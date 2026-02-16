import logging
import re
from datetime import timedelta

from django.shortcuts import get_object_or_404
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from django.core.cache import cache
from django.utils.timezone import now
from django.conf import settings
from django.core.mail import EmailMessage

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import api_view

from .models import (
    SiteSetting,
    HeroSlide,
    About,
    Service,
    Industry,
    ContactMessage,
)

from .serializers import (
    SiteSettingSerializer,
    ServiceSerializer,
    IndustrySerializer,
    HeroSlideSerializer,
    AboutSerializer,
)

logger = logging.getLogger(__name__)

# ==================================================
# CONTACT PROCESSING (PRODUCTION SAFE)
# ==================================================


def process_contact_submission(data, request=None):

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    phone = str(data.get("phone", "")).strip()
    message = str(data.get("message", "")).strip()
    service_id = data.get("service")
    honeypot = str(data.get("website", "")).strip()

    # Honeypot spam detection
    if honeypot:
        return {"success": False, "error": "Spam detected."}, 400

    # Required fields
    if not name or not email or not phone or not message:
        return {
            "success": False,
            "error": "Name, email, phone number, and message are required."
        }, 400

    # Email validation
    try:
        validate_email(email)
    except ValidationError:
        return {
            "success": False,
            "error": "Please enter a valid email address."
        }, 400

    # Phone validation (10–15 digits only)
    if not re.fullmatch(r"[0-9]{10,15}", phone):
        return {
            "success": False,
            "error": "Please enter a valid phone number."
        }, 400


    # Extract client IP
    ip = None
    if request:
        # Handle proxy setups (AWS / Nginx)
        forwarded_for = request.META.get("HTTP_X_FORWARDED_FOR")
        if forwarded_for:
            ip = forwarded_for.split(",")[0].strip()
        else:
            ip = request.META.get("REMOTE_ADDR")

    # Rate limiting (IP-based: 5 submissions per 5 minutes)
    if ip:
        cache_key = f"contact_rate_{ip}"
        request_count = cache.get(cache_key, 0)

        if request_count >= 5:
            return {
                "success": False,
                "error": "Too many submissions. Please try again later."
            }, 429

        cache.set(cache_key, request_count + 1, timeout=300)


    # Fetch service object
    service_obj = None
    if service_id:
        try:
            service_obj = Service.objects.get(id=int(service_id))
        except (Service.DoesNotExist, ValueError, TypeError):
            service_obj = None

    # Save message FIRST (Never fail user submission)
    ContactMessage.objects.create(
        name=name,
        email=email,
        phone=phone,
        message=message,
        service=service_obj,
        ip_address=ip
    )


    service_name = service_obj.name if service_obj else "General Enquiry"

    subject = f"New Contact Form Submission from {name}"

    email_body = f"""
New enquiry received from website.

Name: {name}
Email: {email}
Phone: {phone}
Service: {service_name}

Message:
{message}
"""

    # Try sending email (non-breaking)
    try:
        email_message = EmailMessage(
            subject=subject,
            body=email_body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[settings.CONTACT_RECEIVER_EMAIL],
            reply_to=[email],
        )
        email_message.send(fail_silently=False)

    except Exception as e:
        # Log error but DO NOT break user experience
        logger.error("Contact email failed: %s", str(e))

    return {
        "success": True,
        "message": "Thank you for contacting us. We will get back to you shortly."
    }, 200


# ==================================================
# ================== API SECTION ===================
# ==================================================

class SiteSettingAPI(APIView):
    def get(self, request):
        site_setting = SiteSetting.objects.first()

        if not site_setting:
            return Response({
                "success": False,
                "error": "Site settings not configured."
            }, status=404)

        serializer = SiteSettingSerializer(site_setting)

        return Response({
            "success": True,
            "data": serializer.data
        })


class ServiceListAPI(APIView):
    def get(self, request):
        services = Service.objects.filter(
            is_active=True
        ).order_by("display_order", "name")

        serializer = ServiceSerializer(services, many=True)

        return Response({
            "success": True,
            "count": services.count(),
            "data": serializer.data
        })


class ServiceDetailAPI(APIView):
    def get(self, request, slug):
        service = get_object_or_404(
            Service,
            slug=slug,
            is_active=True
        )

        serializer = ServiceSerializer(service)

        return Response({
            "success": True,
            "data": serializer.data
        })


class IndustryListAPI(APIView):
    def get(self, request):
        industries = Industry.objects.filter(
            is_active=True
        ).order_by("display_order", "name")

        serializer = IndustrySerializer(industries, many=True)

        return Response({
            "success": True,
            "count": industries.count(),
            "data": serializer.data
        })


class HeroSlideListAPI(APIView):
    def get(self, request):
        slides = HeroSlide.objects.filter(
            is_active=True
        ).order_by("display_order")

        serializer = HeroSlideSerializer(slides, many=True)

        return Response({
            "success": True,
            "count": slides.count(),
            "data": serializer.data
        })


class AboutAPI(APIView):
    def get(self, request):
        about = About.objects.first()

        if not about:
            return Response({
                "success": False,
                "error": "About section not configured."
            }, status=404)

        serializer = AboutSerializer(about)

        return Response({
            "success": True,
            "data": serializer.data
        })


@api_view(["POST"])
def ContactMessageAPI(request):
    response_data, status_code = process_contact_submission(
        request.data,
        request
    )
    return Response(response_data, status=status_code)

from django.http import JsonResponse
from django.shortcuts import render, get_object_or_404
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import csrf_protect
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
import re

from .models import (
    SiteSetting,
    About,
    Service,
    Industry,
    ContactMessage,
)


# --------------------------------------------------
# COMMON CONTEXT
# --------------------------------------------------

def common_context():
    """
    Context shared across all public pages.
    Safe, minimal, and optimized.
    """

    site_setting = SiteSetting.objects.first()

    services_qs = Service.objects.filter(
        is_active=True
    ).order_by("display_order", "name")

    industries_qs = Industry.objects.filter(
        is_active=True
    ).order_by("display_order", "name")

    return {
        "site_setting": site_setting,
        "services": services_qs,
        "industries": industries_qs,
    }


# --------------------------------------------------
# HOME
# --------------------------------------------------

def home(request):
    context = common_context()
    context["about"] = About.objects.first()
    return render(request, "website/home.html", context)


# --------------------------------------------------
# SERVICES LIST
# --------------------------------------------------

def services_list(request):
    context = common_context()
    return render(request, "website/services.html", context)


# --------------------------------------------------
# SERVICE DETAIL
# --------------------------------------------------

def service_detail(request, slug):
    service = get_object_or_404(
        Service,
        slug=slug,
        is_active=True
    )

    context = common_context()
    context["service"] = service
    return render(request, "website/service_detail.html", context)


# --------------------------------------------------
# CONTACT FORM (AJAX ONLY)
# --------------------------------------------------

@require_POST
@csrf_protect
def contact_ajax(request):
    """
    Handles contact & enquiry submissions via AJAX.
    Phone number is mandatory.
    Saves service enquiry if provided.
    """

    name = request.POST.get("name", "").strip()
    email = request.POST.get("email", "").strip()
    phone = request.POST.get("phone", "").strip()
    message = request.POST.get("message", "").strip()
    service = request.POST.get("service", "").strip()

    # -----------------------------
    # REQUIRED FIELD VALIDATION
    # -----------------------------
    if not name or not email or not phone or not message:
        return JsonResponse(
            {
                "success": False,
                "error": "Name, email, phone number, and message are required."
            },
            status=400
        )

    # -----------------------------
    # EMAIL VALIDATION
    # -----------------------------
    try:
        validate_email(email)
    except ValidationError:
        return JsonResponse(
            {
                "success": False,
                "error": "Please enter a valid email address."
            },
            status=400
        )

    # -----------------------------
    # PHONE VALIDATION (MANDATORY)
    # Accepts 10–15 digits
    # -----------------------------
    if not re.fullmatch(r"[0-9]{10,15}", phone):
        return JsonResponse(
            {
                "success": False,
                "error": "Please enter a valid phone number."
            },
            status=400
        )

    # -----------------------------
    # SAVE MESSAGE
    # -----------------------------
    ContactMessage.objects.create(
        name=name,
        email=email,
        phone=phone,
        message=message,
        service=service
    )

    return JsonResponse(
        {
            "success": True,
            "message": "Thank you for contacting us. We will get back to you shortly."
        },
        status=200
    )


# --------------------------------------------------
# ERROR HANDLERS
# --------------------------------------------------

def custom_404(request, exception):
    context = common_context()
    return render(request, "404.html", context, status=404)


def custom_500(request):
    context = common_context()
    return render(request, "500.html", context, status=500)

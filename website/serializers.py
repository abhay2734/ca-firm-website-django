from rest_framework import serializers
from .models import Service, Industry, HeroSlide, About, ContactMessage, SiteSetting


# ==========================================
# SITE SETTING SERIALIZER
# ==========================================

class SiteSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSetting
        fields = [
            "id",
            "firm_name",
            "tagline",
            "email",
            "phone_primary",
            "phone_secondary",
            "whatsapp_number",
            "address",
            "working_hours",
            "logo_image",
            "favicon",
            "linkedin_url",
            "google_map_embed_url",
        ]
        read_only_fields = fields

# ==========================================
# SERVICE SERIALIZER
# ==========================================

class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = [
            "id",
            "name",
            "slug",
            "short_description",
            "full_description",
            "image",
        ]
        read_only_fields = fields


# ==========================================
# INDUSTRY SERIALIZER
# ==========================================

class IndustrySerializer(serializers.ModelSerializer):
    class Meta:
        model = Industry
        fields = [
            "id",
            "name",
            "description",
            "icon",
        ]
        read_only_fields = fields

# ==========================================
# HERO SLIDE SERIALIZER
# ==========================================

class HeroSlideSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeroSlide
        fields = [
            "id",
            "title",
            "subtitle",
            "image",
        ]
        read_only_fields = fields


# ==========================================
# ABOUT SERIALIZER
# ==========================================

class AboutSerializer(serializers.ModelSerializer):
    class Meta:
        model = About
        fields = [
            "id",
            "title",
            "description",
        ]
        read_only_fields = fields


# ==========================================
# CONTACT MESSAGE SERIALIZER
# ==========================================

class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = [
            "name",
            "email",
            "phone",
            "message",
            "service",
        ]
        extra_kwargs = {
            "name": {"required": True},
            "email": {"required": True},
            "phone": {"required": True},
            "message": {"required": True},
        }

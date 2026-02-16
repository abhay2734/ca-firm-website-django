from django.contrib import admin
from .models import (
    SiteSetting,
    HeroSlide,
    About,
    Service,
    Industry,
    ContactMessage,
)


# --------------------------------------------------
# SITE SETTINGS (SINGLE RECORD)
# --------------------------------------------------

@admin.register(SiteSetting)
class SiteSettingAdmin(admin.ModelAdmin):
    list_display = (
        "firm_name",
        "email",
        "phone_primary",
        "phone_secondary",
        "whatsapp_number",
    )

    fieldsets = (
        (
            "Firm Information",
            {
                "fields": (
                    "firm_name",
                    "tagline",
                )
            },
        ),
        (
            "Branding",
            {
                "description": (
                    "Upload logo and favicon used across the website.<br>"
                    "<strong>Logo:</strong> Square PNG/JPG (~200x200).<br>"
                    "<strong>Favicon:</strong> ICO/PNG (32x32 or 48x48)."
                ),
                "fields": (
                    "logo_image",
                    "favicon",
                )
            },
        ),
        (
            "Contact Details",
            {
                "fields": (
                    "email",
                    "phone_primary",
                    "phone_secondary",
                    "whatsapp_number",
                    "linkedin_url", 
                )
            },
        ),
        (
            "Office Information",
            {
                "fields": (
                    "address",
                    "working_hours",
                    "google_map_embed_url",
                )
            },
        ),
    )

    def has_add_permission(self, request):
        return not SiteSetting.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


# --------------------------------------------------
# HERO SLIDER
# --------------------------------------------------

@admin.register(HeroSlide)
class HeroSlideAdmin(admin.ModelAdmin):
    list_editable = ("display_order", "is_active")

    list_display = (
        "title",
        "display_order",
        "is_active",
    )

    list_filter = ("is_active",)
    ordering = ("display_order",)


# --------------------------------------------------
# ABOUT SECTION
# --------------------------------------------------

@admin.register(About)
class AboutAdmin(admin.ModelAdmin):
    list_display = ("title",)


# --------------------------------------------------
# SERVICES (Slug Protected)
# --------------------------------------------------

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "slug",
        "display_order",
        "is_active",
        "created_at",
    )

    list_filter = (
    "is_active",
    "created_at",
    "display_order",
    )

    search_fields = (
        "name",
        "short_description",
        "full_description",
    )

    ordering = (
        "display_order",
        "name",
    )

    readonly_fields = (
        "slug",
        "created_at",
        "updated_at",
    )

    def get_readonly_fields(self, request, obj=None):
        # Slug editable only during creation
        if obj:
            return self.readonly_fields
        return ("created_at", "updated_at")


# --------------------------------------------------
# INDUSTRIES
# --------------------------------------------------

@admin.register(Industry)
class IndustryAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "display_order",
        "is_active",
    )

    list_filter = ("is_active",)

    search_fields = (
        "name",
        "description",
    )

    ordering = (
        "display_order",
        "name",
    )


# --------------------------------------------------
# CONTACT MESSAGES (FULLY READ-ONLY)
# --------------------------------------------------

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_select_related = ("service",)
    list_display = (
        "name",
        "email",
        "phone",
        "service",
        "ip_address",
        "created_at",
    )

    list_filter = (
        "service",
        "created_at",
    )

    search_fields = (
        "name",
        "email",
        "phone",
        "service__name",
        "message",
    )

    readonly_fields = (
        "name",
        "email",
        "phone",
        "service",
        "message",
        "ip_address",
        "created_at",
    )

    ordering = ("-created_at",)

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

from django.contrib import admin

from .models import (
    SiteSetting,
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
                    "hero_image",
                )
            },
        ),
        (
            "Branding",
            {
                "description": (
                    "Upload logo and favicon used across the website.<br>"
                    "<strong>Logo:</strong> Square PNG/JPG (~200x200).<br>"
                    "<strong>Favicon:</strong> ICO or PNG (32x32 or 48x48)."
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
                )
            },
        ),
        (
            "Office Information",
            {
                "fields": (
                    "address",
                    "working_hours",
                )
            },
        ),
    )

    def has_add_permission(self, request):
        # Allow only ONE SiteSetting record
        return not SiteSetting.objects.exists()

    def has_delete_permission(self, request, obj=None):
        # Prevent accidental deletion of site settings
        return False


# --------------------------------------------------
# ABOUT SECTION
# --------------------------------------------------

@admin.register(About)
class AboutAdmin(admin.ModelAdmin):
    list_display = ("title",)


# --------------------------------------------------
# SERVICES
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
    )

    search_fields = (
        "name",
        "short_description",
        "full_description",
    )

    prepopulated_fields = {
        "slug": ("name",)
    }

    ordering = (
        "display_order",
        "name",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )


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

    list_filter = (
        "is_active",
    )

    search_fields = (
        "name",
        "description",
    )

    ordering = (
        "display_order",
        "name",
    )

    fieldsets = (
        (
            "Industry Information",
            {
                "fields": (
                    "name",
                    "description",
                    "icon",
                )
            },
        ),
        (
            "Display Settings",
            {
                "fields": (
                    "display_order",
                    "is_active",
                )
            },
        ),
    )


# --------------------------------------------------
# CONTACT MESSAGES (FULLY READ-ONLY)
# --------------------------------------------------

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "phone",
        "service",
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
        "service",
        "message",
    )

    readonly_fields = (
        "name",
        "email",
        "phone",
        "service",
        "message",
        "created_at",
    )

    ordering = ("-created_at",)

    def has_add_permission(self, request):
        # Messages should only be created from frontend
        return False

    def has_change_permission(self, request, obj=None):
        # Prevent editing of submitted messages
        return False

    def has_delete_permission(self, request, obj=None):
        # Prevent deletion of messages
        return False

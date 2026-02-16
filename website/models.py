import os
import re
from django.db import models
from django.utils.text import slugify
from django.core.exceptions import ValidationError
from django.core.files.images import get_image_dimensions


# --------------------------------------------------
# FILE NAME NORMALIZATION
# --------------------------------------------------

def clean_filename(filename):
    name, ext = os.path.splitext(filename)
    name = name.lower()
    name = re.sub(r"[^a-z0-9]+", "-", name)
    name = name.strip("-")
    return f"{name}{ext.lower()}"


def branding_upload(instance, filename):
    return os.path.join("branding", clean_filename(filename))


def hero_upload(instance, filename):
    return os.path.join("hero", clean_filename(filename))


def service_upload(instance, filename):
    return os.path.join("services", clean_filename(filename))


def industry_upload(instance, filename):
    return os.path.join("industries", clean_filename(filename))


# --------------------------------------------------
# IMAGE VALIDATION
# --------------------------------------------------

def validate_image(file):
    max_size_mb = 2

    if file.size > max_size_mb * 1024 * 1024:
        raise ValidationError("Image file too large (max 2MB).")

    valid_extensions = [".jpg", ".jpeg", ".png", ".webp", ".ico"]
    extension = os.path.splitext(file.name)[1].lower()

    if extension not in valid_extensions:
        raise ValidationError(
            "Unsupported file type. Allowed: jpg, jpeg, png, webp, ico."
        )

    # Validate actual image content
    try:
        get_image_dimensions(file)
    except Exception:
        raise ValidationError("Uploaded file is not a valid image.")


# --------------------------------------------------
# SITE SETTINGS
# --------------------------------------------------

class SiteSetting(models.Model):
    firm_name = models.CharField(max_length=255)
    tagline = models.CharField(max_length=255, blank=True)
    email = models.EmailField()

    phone_primary = models.CharField(max_length=20)
    phone_secondary = models.CharField(max_length=20, blank=True)
    whatsapp_number = models.CharField(max_length=20, blank=True)
    linkedin_url = models.URLField(blank=True, null=True)

    address = models.TextField()
    working_hours = models.CharField(max_length=255, blank=True)
    
    google_map_embed_url = models.URLField(max_length=1000, blank=True, null=True)


    logo_image = models.ImageField(
        upload_to=branding_upload,
        blank=True,
        null=True,
        validators=[validate_image]
    )

    favicon = models.ImageField(
        upload_to=branding_upload,
        blank=True,
        null=True,
        validators=[validate_image]
    )

    class Meta:
        verbose_name = "Site Setting"
        verbose_name_plural = "Site Settings"
        constraints = [
            models.UniqueConstraint(fields=["firm_name"], name="unique_firm_name")
        ]


    def __str__(self):
        return self.firm_name


# --------------------------------------------------
# HERO SLIDER
# --------------------------------------------------

class HeroSlide(models.Model):
    title = models.CharField(max_length=255, blank=True)
    subtitle = models.CharField(max_length=255, blank=True)

    image = models.ImageField(
        upload_to=hero_upload,
        validators=[validate_image]
    )

    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["display_order"]
        indexes = [
            models.Index(fields=["display_order"]),
            models.Index(fields=["is_active"]),
        ]

    def __str__(self):
        return self.title if self.title else f"Hero Slide {self.id}"


# --------------------------------------------------
# ABOUT
# --------------------------------------------------

class About(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()

    def __str__(self):
        return self.title


# --------------------------------------------------
# SERVICES
# --------------------------------------------------

class Service(models.Model):
    name = models.CharField(max_length=255, unique=True)
    slug = models.SlugField(max_length=255, unique=True, blank=True)

    short_description = models.TextField()
    full_description = models.TextField()

    image = models.ImageField(
        upload_to=service_upload,
        blank=True,
        null=True,
        validators=[validate_image]
    )

    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "name"]
        indexes = [
            models.Index(fields=["slug"]),
            models.Index(fields=["is_active"]),
            models.Index(fields=["display_order"]),
        ]


    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.name)
            slug = base_slug
            counter = 1
            while Service.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


# --------------------------------------------------
# INDUSTRIES
# --------------------------------------------------

class Industry(models.Model):
    name = models.CharField(max_length=255, unique=True)
    description = models.TextField()

    icon = models.ImageField(
        upload_to=industry_upload,
        blank=True,
        null=True,
        validators=[validate_image]
    )

    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["display_order", "name"]
        indexes = [
            models.Index(fields=["is_active"]),
            models.Index(fields=["display_order"]),
        ]


    def __str__(self):
        return self.name


# --------------------------------------------------
# CONTACT MESSAGE
# --------------------------------------------------

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    message = models.TextField()

    service = models.ForeignKey(
        Service,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="contact_messages"
    )

    created_at = models.DateTimeField(auto_now_add=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)


    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["created_at"]),
            models.Index(fields=["email"]),
        ]


    def __str__(self):
        return f"{self.name} - {self.email}"

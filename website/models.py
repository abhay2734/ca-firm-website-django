from django.db import models
from django.utils.text import slugify


class SiteSetting(models.Model):
    firm_name = models.CharField(max_length=255)
    tagline = models.CharField(max_length=255)
    email = models.EmailField()

    phone_primary = models.CharField(
        max_length=20,
        help_text="Primary contact number"
    )
    phone_secondary = models.CharField(
        max_length=20,
        blank=True,
        help_text="Secondary contact number (optional)"
    )

    whatsapp_number = models.CharField(
        max_length=20,
        blank=True,
        help_text="WhatsApp number with country code, e.g. 919876543210"
    )

    address = models.TextField()
    working_hours = models.CharField(max_length=255)

    # =========================
    # BRANDING (DYNAMIC)
    # =========================

    logo_image = models.ImageField(
        upload_to="branding/",
        blank=True,
        null=True,
        help_text="Navbar logo (recommended: square PNG, ~200x200)"
    )

    favicon = models.ImageField(
        upload_to="branding/",
        blank=True,
        null=True,
        help_text="Favicon (.ico or .png, recommended: 32x32 or 48x48)"
    )

    # =========================
    # HERO IMAGE
    # =========================

    hero_image = models.ImageField(
        upload_to="hero/",
        blank=True,
        null=True,
        help_text="Homepage hero/banner image"
    )

    class Meta:
        verbose_name = "Site Setting"
        verbose_name_plural = "Site Settings"

    def __str__(self):
        return self.firm_name


class About(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()

    class Meta:
        verbose_name = "About Section"
        verbose_name_plural = "About Section"

    def __str__(self):
        return self.title


class Service(models.Model):
    """
    Core Service model.
    Powers:
    - /services/
    - /services/<slug>/
    """

    name = models.CharField(
        max_length=255,
        unique=True,
        help_text="Service name (e.g. GST Compliance)"
    )

    slug = models.SlugField(
        max_length=255,
        unique=True,
        blank=True,
        null=True,
        help_text="Auto-generated from service name"
    )

    short_description = models.TextField(
        help_text="Shown on services listing page"
    )

    full_description = models.TextField(
        help_text="Shown on service detail page"
    )

    image = models.ImageField(
        upload_to="services/",
        blank=True,
        null=True,
        help_text="Service banner / thumbnail image"
    )

    display_order = models.PositiveIntegerField(
        default=0,
        help_text="Lower number appears first"
    )

    is_active = models.BooleanField(
        default=True,
        help_text="Uncheck to hide this service from the website"
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Service"
        verbose_name_plural = "Services"
        ordering = ["display_order", "name"]

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.name)
            slug = base_slug
            counter = 1
            while Service.objects.filter(slug=slug).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Industry(models.Model):
    """
    Industries We Serve (Homepage Section)
    Fully dynamic & admin-managed
    """

    name = models.CharField(max_length=255)
    description = models.TextField()

    icon = models.ImageField(
        upload_to="industries/",
        blank=True,
        null=True,
        help_text="Icon image (SVG / PNG / JPG)"
    )

    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = "Industry"
        verbose_name_plural = "Industries We Serve"
        ordering = ["display_order", "name"]

    def __str__(self):
        return self.name


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    message = models.TextField()

    service = models.CharField(
        max_length=255,
        blank=True,
        help_text="Service user enquired about (if any)"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Contact Message"
        verbose_name_plural = "Contact Messages"

    def __str__(self):
        return f"{self.name} - {self.email}"

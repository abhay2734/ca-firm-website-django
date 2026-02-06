from django.contrib.sitemaps import Sitemap
from django.urls import reverse

from .models import Service


class StaticViewSitemap(Sitemap):
    priority = 0.8
    changefreq = "weekly"

    def items(self):
        return [
            "website:home",
            "website:services",
        ]

    def location(self, item):
        return reverse(item)


class ServiceSitemap(Sitemap):
    priority = 0.9
    changefreq = "weekly"

    def items(self):
        return Service.objects.filter(is_active=True)

    def location(self, obj):
        return reverse("website:service_detail", args=[obj.slug])

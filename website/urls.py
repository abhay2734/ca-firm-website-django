from django.urls import path
from . import views

app_name = "website"

urlpatterns = [

    # ==============================
    # API ROUTES ONLY
    # ==============================

    path("api/sitesettings/", views.SiteSettingAPI.as_view(), name="api_sitesettings"),

    path("api/services/", views.ServiceListAPI.as_view(), name="api_services"),
    path("api/services/<slug:slug>/", views.ServiceDetailAPI.as_view(), name="api_service_detail"),

    path("api/industries/", views.IndustryListAPI.as_view(), name="api_industries"),

    path("api/heroslides/", views.HeroSlideListAPI.as_view(), name="api_heroslides"),

    path("api/about/", views.AboutAPI.as_view(), name="api_about"),

    path("api/contact/", views.ContactMessageAPI, name="api_contact"),
]

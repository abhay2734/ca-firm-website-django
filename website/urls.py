from django.urls import path
from . import views

app_name = "website"

urlpatterns = [
    # Home
    path("", views.home, name="home"),

    # Services
    path("services/", views.services_list, name="services"),
    path("services/<slug:slug>/", views.service_detail, name="service_detail"),

    # Contact (AJAX only)
    path("contact/ajax/", views.contact_ajax, name="contact_ajax"),
]

from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("ensino.urls_api")),
    path("", include("ensino.urls")),
]

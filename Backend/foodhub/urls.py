
from django.contrib import admin
from django.urls import path
from django.http import JsonResponse


def api_home(request):
    return JsonResponse({
        "success": True,
        "message": "Welcome to FoodHub API!",
        "project": "FoodHub",
        "version": "1.0"
    })


urlpatterns = [
    path('admin/', admin.site.urls),

    # Main API Endpoint
    path('api/', api_home, name='api-home'),
]

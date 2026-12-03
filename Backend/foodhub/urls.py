
from django.contrib import admin
from django.urls import path, include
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

    path('api/', api_home, name='api-home'),

    path('api/', include('categories.urls')),
    path('api/', include('foods.urls')),
    path('api/', include('orders.urls')),
    path('api/', include('payments.urls')),
    path('api/', include('contact.urls')),

    path('api/users/', include('users.urls')),
]

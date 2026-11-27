from django.contrib import admin
from django.urls import path, include


urlpatterns = [
    path(
        "admin/",
        admin.site.urls
    ),

    path(
        "api/categories/",
        include("categories.urls")
    ),

    path(
        "api/foods/",
        include("foods.urls")
    ),

    path(
        "api/orders/",
        include("orders.urls")
    ),

    path(
        "api/users/",
        include("users.urls")
    ),
]
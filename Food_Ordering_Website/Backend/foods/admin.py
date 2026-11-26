from django.contrib import admin

from .models import Food


@admin.register(Food)
class FoodAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "name",
        "category",
        "price",
        "status",
        "created_at",
    )

    search_fields = (
        "name",
        "category__name",
    )

    list_filter = (
        "category",
        "status",
        "created_at",
    )
from django.contrib import admin
from .models import Food


@admin.register(Food)
class FoodAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'name',
        'category',
        'price',
        'is_available',
        'created_at'
    )

    list_filter = ('category', 'is_available')
    search_fields = ('name',)
    ordering = ('name',)
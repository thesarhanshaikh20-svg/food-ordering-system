
from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = (
        "food",
        "food_name",
        "quantity",
        "unit_price",
        "subtotal",
    )
    can_delete = False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "customer_name",
        "customer_email",
        "customer_phone",
        "total_amount",
        "status",
        "created_at",
    )

    list_filter = ("status", "created_at")

    search_fields = (
        "customer_name",
        "customer_email",
        "customer_phone",
    )

    readonly_fields = ("created_at",)

    inlines = [OrderItemInline]

    ordering = ("-created_at",)

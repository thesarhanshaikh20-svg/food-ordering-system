from django.contrib import admin

from .models import Order, OrderItem


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "customer_name",
        "phone",
        "total_amount",
        "status",
        "order_date",
    )

    search_fields = (
        "customer_name",
        "phone",
    )

    list_filter = (
        "status",
        "order_date",
    )


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "order",
        "food",
        "quantity",
        "price",
        "subtotal",
    )

    search_fields = (
        "food__name",
    )
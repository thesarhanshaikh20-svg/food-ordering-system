
from decimal import Decimal

from rest_framework import serializers
from django.db import transaction

from .models import Order, OrderItem
from foods.models import Food


class OrderItemSerializer(serializers.ModelSerializer):
    food_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = OrderItem
        fields = [
            'id',
            'food_id',
            'food_name',
            'quantity',
            'unit_price',
            'subtotal',
        ]
        read_only_fields = [
            'id',
            'food_name',
            'unit_price',
            'subtotal',
        ]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'user',
            'account_deleted',
            'customer_name',
            'customer_email',
            'customer_phone',
            'delivery_address',
            'total_amount',
            'status',
            'created_at',
            'items',
        ]
        read_only_fields = [
            'id',
            'user',
            'account_deleted',
            'total_amount',
            'created_at',
        ]

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data.pop('items')

        request = self.context.get('request')

        if request and request.user.is_authenticated:
            validated_data['user'] = request.user

            if not validated_data.get('customer_email'):
                validated_data['customer_email'] = request.user.email

        total_amount = Decimal('0.00')

        order = Order.objects.create(
            total_amount=total_amount,
            **validated_data
        )

        for item_data in items_data:
            food_id = item_data['food_id']
            quantity = item_data['quantity']

            try:
                food = Food.objects.get(
                    id=food_id,
                    is_available=True
                )
            except Food.DoesNotExist:
                raise serializers.ValidationError({
                    'items': f'Food with ID {food_id} is unavailable.'
                })

            unit_price = food.price
            subtotal = unit_price * quantity
            total_amount += subtotal

            OrderItem.objects.create(
                order=order,
                food=food,
                food_name=food.name,
                quantity=quantity,
                unit_price=unit_price,
                subtotal=subtotal
            )

        order.total_amount = total_amount
        order.save(update_fields=['total_amount'])

        return order

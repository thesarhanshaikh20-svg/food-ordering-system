from rest_framework import serializers

from .models import (
    Order,
    OrderItem,
)

from foods.models import Food


class OrderItemSerializer(serializers.ModelSerializer):
    food_name = serializers.CharField(
        source="food.name",
        read_only=True
    )

    class Meta:
        model = OrderItem
        fields = [
            "id",
            "food",
            "food_name",
            "quantity",
            "price",
            "subtotal",
        ]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Order
        fields = [
            "id",
            "customer_name",
            "phone",
            "address",
            "total_amount",
            "status",
            "order_date",
            "items",
        ]


class CreateOrderSerializer(serializers.Serializer):
    customer_name = serializers.CharField()
    phone = serializers.CharField()
    address = serializers.CharField()

    total_amount = serializers.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    items = serializers.ListField()

    def create(self, validated_data):
        items = validated_data.pop("items")

        order = Order.objects.create(
            **validated_data
        )

        for item in items:
            try:
                food = Food.objects.get(
                    id=item["food"]
                )

                OrderItem.objects.create(
                    order=order,
                    food=food,
                    quantity=item["quantity"],
                    price=item["price"],
                    subtotal=item["subtotal"],
                )

            except Food.DoesNotExist:
                raise serializers.ValidationError(
                    {
                        "food": f"Food with id {item['food']} does not exist"
                    }
                )

        return order
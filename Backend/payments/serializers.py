from rest_framework import serializers

from .models import Payment
from orders.models import Order


class PaymentSerializer(serializers.ModelSerializer):

    order = serializers.PrimaryKeyRelatedField(
        queryset=Order.objects.all()
    )

    class Meta:
        model = Payment
        fields = '__all__'

        read_only_fields = [
            'id',
            'amount',
            'created_at',
        ]

    def create(self, validated_data):
        order = validated_data['order']

        validated_data['amount'] = order.total_amount

        return Payment.objects.create(**validated_data)

    def update(self, instance, validated_data):
        order = validated_data.get('order', instance.order)

        instance.order = order
        instance.amount = order.total_amount

        instance.payment_method = validated_data.get(
            'payment_method',
            instance.payment_method
        )

        instance.transaction_id = validated_data.get(
            'transaction_id',
            instance.transaction_id
        )

        instance.status = validated_data.get(
            'status',
            instance.status
        )

        instance.save()

        return instance
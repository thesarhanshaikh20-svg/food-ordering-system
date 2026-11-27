from rest_framework import generics
from rest_framework.response import Response
from rest_framework import status

from .models import Order

from .serializers import (
    OrderSerializer,
    CreateOrderSerializer,
)


class OrderListCreateView(
    generics.ListCreateAPIView
):
    queryset = Order.objects.all().order_by(
        "-order_date"
    )

    serializer_class = OrderSerializer

    def create(
        self,
        request,
        *args,
        **kwargs
    ):
        serializer = (
            CreateOrderSerializer(
                data=request.data
            )
        )

        serializer.is_valid(
            raise_exception=True
        )

        order = serializer.save()

        return Response(
            OrderSerializer(order).data,
            status=status.HTTP_201_CREATED,
        )


class OrderDetailView(
    generics.RetrieveUpdateDestroyAPIView
):
    queryset = Order.objects.all()

    serializer_class = OrderSerializer
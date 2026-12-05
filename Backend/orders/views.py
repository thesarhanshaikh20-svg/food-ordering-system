
from rest_framework import viewsets, permissions

from .models import Order
from .serializers import OrderSerializer


class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer

    def get_permissions(self):
        if self.action in [
            'update',
            'partial_update',
            'destroy'
        ]:
            permission_classes = [permissions.IsAdminUser]
        else:
            permission_classes = [permissions.IsAuthenticated]

        return [permission() for permission in permission_classes]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff or user.is_superuser:
            return Order.objects.all().prefetch_related('items')

        return Order.objects.filter(
            user=user
        ).prefetch_related('items')

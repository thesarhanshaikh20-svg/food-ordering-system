
from django.utils import timezone

from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Order
from .serializers import OrderSerializer


class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer

    def get_permissions(self):
        admin_actions = [
            'update',
            'partial_update',
            'destroy',
            'archive',
            'restore',
            'archived',
        ]

        if self.action in admin_actions:
            permission_classes = [permissions.IsAdminUser]
        else:
            permission_classes = [permissions.IsAuthenticated]

        return [permission() for permission in permission_classes]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff or user.is_superuser:
            queryset = Order.objects.all().prefetch_related('items')

            # Normal admin order list excludes archived orders.
            if self.action == 'list':
                queryset = queryset.filter(is_archived=False)

            return queryset

        # Customers can only see their own orders.
        return Order.objects.filter(
            user=user
        ).prefetch_related('items')

    def destroy(self, request, *args, **kwargs):
        order = self.get_object()

        if not order.is_archived:
            order.is_archived = True
            order.archived_at = timezone.now()
            order.save(update_fields=['is_archived', 'archived_at'])

        return Response(
            {
                'success': True,
                'message': f'Order #{order.id} archived successfully. It was not permanently deleted.'
            },
            status=status.HTTP_200_OK
        )

    @action(detail=False, methods=['get'])
    def archived(self, request):
        orders = Order.objects.filter(
            is_archived=True
        ).prefetch_related('items')

        serializer = self.get_serializer(orders, many=True)

        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def archive(self, request, pk=None):
        order = self.get_object()

        if order.is_archived:
            return Response({
                'success': True,
                'message': 'This order is already archived.'
            })

        order.is_archived = True
        order.archived_at = timezone.now()
        order.save(update_fields=['is_archived', 'archived_at'])

        return Response({
            'success': True,
            'message': f'Order #{order.id} archived successfully.'
        })

    @action(detail=True, methods=['post'])
    def restore(self, request, pk=None):
        order = self.get_object()

        if not order.is_archived:
            return Response({
                'success': True,
                'message': 'This order is already active.'
            })

        order.is_archived = False
        order.archived_at = None
        order.save(update_fields=['is_archived', 'archived_at'])

        return Response({
            'success': True,
            'message': f'Order #{order.id} restored successfully.'
        })

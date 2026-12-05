
from django.db.models.deletion import ProtectedError

from rest_framework import viewsets, permissions, status
from rest_framework.response import Response

from .models import Category
from .serializers import CategorySerializer


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            permission_classes = [permissions.AllowAny]
        else:
            permission_classes = [permissions.IsAdminUser]

        return [permission() for permission in permission_classes]

    def destroy(self, request, *args, **kwargs):
        category = self.get_object()

        try:
            category.delete()

        except ProtectedError:
            return Response(
                {
                    "detail": (
                        "This category cannot be deleted because "
                        "food items are assigned to it. "
                        "Move those food items to another category "
                        "or delete them first."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        return Response(
            status=status.HTTP_204_NO_CONTENT
        )

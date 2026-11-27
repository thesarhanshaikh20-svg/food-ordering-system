from rest_framework import serializers

from .models import Food


class FoodSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source="category.name",
        read_only=True
    )

    class Meta:
        model = Food

        fields = [
            "id",
            "name",
            "category",
            "category_name",
            "description",
            "price",
            "image",
            "status",
            "created_at",
        ]
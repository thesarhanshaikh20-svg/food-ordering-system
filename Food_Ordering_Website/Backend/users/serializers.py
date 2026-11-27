from rest_framework import serializers

from .models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User

        fields = [
            "id",
            "name",
            "email",
            "phone",
            "password",
            "role",
            "created_at",
        ]

        extra_kwargs = {
            "password": {
                "write_only": True
            }
        }
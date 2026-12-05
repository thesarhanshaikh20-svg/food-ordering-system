
from django.contrib.auth import authenticate
from django.contrib.auth.models import User

from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import (
    AllowAny,
    IsAuthenticated,
    IsAdminUser
)
from rest_framework.authtoken.models import Token

from .models import CustomerProfile
from .serializers import (
    RegisterSerializer,
    LoginSerializer,
    CustomerProfileSerializer
)


def get_user_data(user):
    is_admin = user.is_staff or user.is_superuser

    return {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "is_admin": is_admin,
        "role": "admin" if is_admin else "customer"
    }


class RegisterAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            user = serializer.save()
            token, created = Token.objects.get_or_create(user=user)

            return Response({
                "success": True,
                "message": "Registration successful!",
                "token": token.key,
                "user": get_user_data(user)
            }, status=status.HTTP_201_CREATED)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class LoginAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)

        if serializer.is_valid():
            email = serializer.validated_data["email"]
            password = serializer.validated_data["password"]

            try:
                user = User.objects.get(email__iexact=email)
            except User.DoesNotExist:
                return Response({
                    "success": False,
                    "message": "Invalid email or password."
                }, status=status.HTTP_400_BAD_REQUEST)

            authenticated_user = authenticate(
                request,
                username=user.username,
                password=password
            )

            if authenticated_user is not None:
                token, created = Token.objects.get_or_create(
                    user=authenticated_user
                )

                return Response({
                    "success": True,
                    "message": "Login successful!",
                    "token": token.key,
                    "user": get_user_data(authenticated_user)
                })

            return Response({
                "success": False,
                "message": "Invalid email or password."
            }, status=status.HTTP_400_BAD_REQUEST)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class LogoutAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.user.auth_token.delete()

        return Response({
            "success": True,
            "message": "Logout successful!"
        })


class AdminUserCountAPIView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        total_users = User.objects.filter(
            is_staff=False,
            is_superuser=False
        ).count()

        return Response({
            "total_users": total_users
        })


class CustomerProfileViewSet(viewsets.ModelViewSet):
    serializer_class = CustomerProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return CustomerProfile.objects.filter(
            user=self.request.user
        )

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

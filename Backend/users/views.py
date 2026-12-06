
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db import transaction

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


class AdminCustomerListAPIView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        users = User.objects.filter(
            is_superuser=False
        ).select_related("customer_profile").order_by("-date_joined")

        customers = []

        for user in users:
            profile = getattr(user, "customer_profile", None)

            customers.append({
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "phone": profile.phone if profile else "",
                "address": profile.address if profile else "",
                "role": "admin" if user.is_staff else "customer",
                "is_admin": user.is_staff,
                "date_joined": user.date_joined
            })

        return Response(customers, status=status.HTTP_200_OK)


class AdminCustomerRoleAPIView(APIView):
    permission_classes = [IsAdminUser]

    @transaction.atomic
    def patch(self, request, user_id):
        role = request.data.get("role")

        if role not in ["admin", "customer"]:
            return Response({
                "success": False,
                "message": "Role must be either admin or customer."
            }, status=status.HTTP_400_BAD_REQUEST)

        try:
            target_user = User.objects.select_for_update().get(
                id=user_id
            )
        except User.DoesNotExist:
            return Response({
                "success": False,
                "message": "User not found."
            }, status=status.HTTP_404_NOT_FOUND)

        if target_user.is_superuser:
            return Response({
                "success": False,
                "message": "Superuser role cannot be changed."
            }, status=status.HTTP_403_FORBIDDEN)

        if target_user.id == request.user.id:
            return Response({
                "success": False,
                "message": "You cannot change your own role."
            }, status=status.HTTP_403_FORBIDDEN)

        make_admin = role == "admin"
        role_changed = target_user.is_staff != make_admin

        if not make_admin and target_user.is_staff:
            remaining_admins = User.objects.select_for_update().filter(
                is_staff=True,
                is_superuser=False
            ).count()

            if remaining_admins <= 1:
                return Response({
                    "success": False,
                    "message": "The last remaining admin cannot be demoted."
                }, status=status.HTTP_400_BAD_REQUEST)

        target_user.is_staff = make_admin
        target_user.is_superuser = False

        target_user.save(update_fields=[
            "is_staff",
            "is_superuser"
        ])

        # Revoke the old session whenever the role actually changes.
        # The user must log in again with the updated permissions.
        if role_changed:
            Token.objects.filter(user=target_user).delete()

        return Response({
            "success": True,
            "message": (
                f"{target_user.username} is now an "
                f"{role.capitalize()}. "
                "They must log in again to continue."
                if role_changed
                else f"{target_user.username} is already a {role.capitalize()}."
            ),
            "user": get_user_data(target_user)
        }, status=status.HTTP_200_OK)


class CustomerProfileViewSet(viewsets.ModelViewSet):
    serializer_class = CustomerProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return CustomerProfile.objects.filter(
            user=self.request.user
        )

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import User
from .serializers import UserSerializer


class RegisterView(APIView):
    def post(self, request):
        email = request.data.get("email")

        if User.objects.filter(
            email=email
        ).exists():
            return Response(
                {
                    "message":
                    "User already exists"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = UserSerializer(
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class LoginView(APIView):
    def post(self, request):
        email = request.data.get("email")

        password = request.data.get(
            "password"
        )

        try:
            user = User.objects.get(
                email=email,
                password=password
            )

            return Response(
                {
                    "id": user.id,
                    "name": user.name,
                    "email": user.email,
                    "phone": user.phone,
                    "role": user.role,
                }
            )

        except User.DoesNotExist:
            return Response(
                {
                    "message":
                    "Invalid Email or Password"
                },
                status=status.HTTP_401_UNAUTHORIZED
            )
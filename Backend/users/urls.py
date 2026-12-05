
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    CustomerProfileViewSet,
    RegisterAPIView,
    LoginAPIView,
    LogoutAPIView,
    AdminUserCountAPIView
)

router = DefaultRouter()
router.register('profile', CustomerProfileViewSet, basename='profile')

urlpatterns = [
    path('register/', RegisterAPIView.as_view(), name='register'),
    path('login/', LoginAPIView.as_view(), name='login'),
    path('logout/', LogoutAPIView.as_view(), name='logout'),

    path(
        'admin/count/',
        AdminUserCountAPIView.as_view(),
        name='admin-user-count'
    ),

    path('', include(router.urls)),
]

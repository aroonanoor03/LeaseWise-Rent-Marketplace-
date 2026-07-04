from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DisputeViewSet, NotificationViewSet

router = DefaultRouter()
router.register(r'disputes', DisputeViewSet, basename='dispute')
router.register(r'notifications', NotificationViewSet, basename='notification')

urlpatterns = [
    path('', include(router.urls)),
]

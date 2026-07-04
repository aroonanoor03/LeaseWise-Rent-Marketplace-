from rest_framework import viewsets, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from django.db import models
from .models import Category, Listing
from .serializers import CategorySerializer, ListingSerializer

class IsOwnerOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.owner == request.user

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Read-only viewset for Categories.
    """
    queryset = Category.objects.filter(parent=None) # Get top-level categories
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]

class ListingViewSet(viewsets.ModelViewSet):
    """
    CRUD for Listings.
    - Public: List/Retrieve Active listings.
    - Authenticated: Create listings.
    - Owner: Update/Delete own listings.
    """
    queryset = Listing.objects.filter(status='ACTIVE')
    serializer_class = ListingSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'location']
    search_fields = ['title', 'description']
    ordering_fields = ['price_day', 'created_at']

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            permission_classes = [permissions.AllowAny]
        elif self.action == 'create':
            permission_classes = [permissions.IsAuthenticated]
        else:
            permission_classes = [IsOwnerOrReadOnly]
        return [permission() for permission in permission_classes]

    def get_queryset(self):
        # Owners can see their own non-active listings
        if self.action == 'list' and self.request.user.is_authenticated:
            return Listing.objects.filter(models.Q(status='ACTIVE') | models.Q(owner=self.request.user))
        return Listing.objects.filter(status='ACTIVE')

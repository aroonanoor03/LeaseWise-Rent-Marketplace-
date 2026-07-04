from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import Order
from .serializers import OrderSerializer

class OrderViewSet(viewsets.ModelViewSet):
    """
    CRUD for Orders.
    - Renter: Can Create, View own orders.
    - Owner: Can View orders for their listings, Approve/Reject.
    """
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        # Return orders where user is either the Renter OR the Owner of the listing
        return Order.objects.filter(
            Q(renter=user) | Q(listing__owner=user)
        ).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(renter=self.request.user)

    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        order = self.get_object()
        if request.user != order.listing.owner:
            return Response({"error": "Only the owner can approve this order"}, status=status.HTTP_403_FORBIDDEN)
        
        order.status = Order.Status.APPROVED
        order.save()
        return Response({"status": "Order Approved"})

    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        order = self.get_object()
        if request.user != order.listing.owner:
            return Response({"error": "Only the owner can reject this order"}, status=status.HTTP_403_FORBIDDEN)
        
        order.status = Order.Status.REJECTED
        order.save()
        return Response({"status": "Order Rejected"})

    @action(detail=True, methods=['post'])
    def complete(self, request, pk=None):
        order = self.get_object()
        # Either party can mark complete? Usually Owner or System. Let's say Owner for now.
        if request.user != order.listing.owner:
            return Response({"error": "Only the owner can mark as complete"}, status=status.HTTP_403_FORBIDDEN)
        
        order.status = Order.Status.COMPLETED
        order.payment_status = Order.PaymentStatus.PAID
        order.save()
        return Response({"status": "Order Completed"})
    @action(detail=False, methods=['get'], url_path='availability/(?P<listing_id>[^/.]+)')
    def availability(self, request, listing_id=None):
        """
        Get availability for a specific listing.
        Returns a list of date ranges that are booked or pending.
        """
        if not listing_id:
             return Response({"error": "Listing ID is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        # Filter for active orders
        active_statuses = [Order.Status.PENDING, Order.Status.APPROVED, Order.Status.ONGOING]
        orders = Order.objects.filter(
            listing_id=listing_id,
            status__in=active_statuses
        ).values('start_date', 'end_date', 'status')
        
        return Response(orders)

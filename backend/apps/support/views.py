from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Dispute, Notification
from .serializers import DisputeSerializer, NotificationSerializer

class DisputeViewSet(viewsets.ModelViewSet):
    """
    CRUD for Disputes.
    - Standard Users: Create disputes, View own disputes.
    - Admin: View all, Update status.
    """
    serializer_class = DisputeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN': # Assuming role field exists as defined in User model
            return Dispute.objects.all()
        return Dispute.objects.filter(raised_by=user)

class NotificationViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Read-only for Notifications.
    - Users: View their own notifications.
    - Action: Mark as read.
    """
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user).order_by('-created_at')

    @action(detail=True, methods=['post'])
    def read(self, request, pk=None):
        notification = self.get_object()
        notification.is_read = True
        notification.save()
        return Response({"status": "Marked as read"})

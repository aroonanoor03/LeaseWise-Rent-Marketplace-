from rest_framework import serializers
from .models import Dispute, Notification

class DisputeSerializer(serializers.ModelSerializer):
    order_title = serializers.CharField(source='order.listing.title', read_only=True)
    raised_by_name = serializers.CharField(source='raised_by.username', read_only=True)

    class Meta:
        model = Dispute
        fields = (
            'id', 'order', 'order_title', 'raised_by', 'raised_by_name',
            'reason', 'description', 'evidence',
            'status', 'resolution_notes', 'created_at'
        )
        read_only_fields = ('raised_by', 'status', 'resolution_notes', 'created_at')

    def create(self, validated_data):
        validated_data['raised_by'] = self.context['request'].user
        return super().create(validated_data)

class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = ('id', 'message', 'is_read', 'created_at')
        read_only_fields = ('message', 'created_at')

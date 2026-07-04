from rest_framework import serializers
from .models import Order
from apps.store.serializers import ListingSerializer
from datetime import date

class OrderSerializer(serializers.ModelSerializer):
    listing_details = ListingSerializer(source='listing', read_only=True)
    renter_name = serializers.CharField(source='renter.username', read_only=True)
    owner_name = serializers.CharField(source='listing.owner.username', read_only=True)

    class Meta:
        model = Order
        fields = (
            'id', 'renter', 'renter_name', 
            'listing', 'listing_details', 'owner_name',
            'start_date', 'end_date', 'total_price', 
            'status', 'payment_status', 'created_at'
        )
        read_only_fields = ('renter', 'total_price', 'status', 'payment_status', 'created_at')

    def validate(self, data):
        start_date = data.get('start_date')
        end_date = data.get('end_date')

        if start_date and end_date:
            if start_date < date.today():
                raise serializers.ValidationError("Start date cannot be in the past.")
            if end_date <= start_date:
                raise serializers.ValidationError("End date must be after start date.")
        
        return data

    def create(self, validated_data):
        # Auto-calculate price
        listing = validated_data['listing']
        start_date = validated_data['start_date']
        end_date = validated_data['end_date']
        
        delta = end_date - start_date
        days = max(delta.days, 1)
        
        # Simple pricing logic: Use daily price * days
        # Future: Use weekly/monthly logic if applicable
        total_price = listing.price_day * days
        
        validated_data['total_price'] = total_price
        validated_data['renter'] = self.context['request'].user
        
        return super().create(validated_data)

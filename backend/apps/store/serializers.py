from rest_framework import serializers
from django.conf import settings
from .models import Category, Listing

class CategorySerializer(serializers.ModelSerializer):
    children = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ('id', 'name', 'slug', 'image', 'children')

    def get_children(self, obj):
        if obj.children.exists():
            return CategorySerializer(obj.children.all(), many=True).data
        return []

class ListingSerializer(serializers.ModelSerializer):
    category_name = serializers.SerializerMethodField()
    subcategory_name = serializers.SerializerMethodField()
    
    # Frontend mapping
    id = serializers.CharField(source='pk', read_only=True) # Use PK as ID for frontend compatibility
    lenderId = serializers.CharField(source='owner.username', read_only=True)
    dailyRate = serializers.DecimalField(source='price_day', max_digits=10, decimal_places=2)
    reviewCount = serializers.IntegerField(source='review_count', read_only=True)
    kitIncludes = serializers.JSONField(source='kit_includes', required=False)
    
    # Override image field to return full URL
    image = serializers.SerializerMethodField()
    
    def get_image(self, obj):
        # If there's a main image file, return its full URL
        if obj.image:
            request = self.context.get('request')
            if request:
                try:
                    # obj.image is an ImageField, use .url to get the path
                    return request.build_absolute_uri(obj.image.url)
                except (ValueError, AttributeError):
                    # If image is a string path, construct URL manually
                    if isinstance(obj.image, str):
                        return request.build_absolute_uri(obj.image)
                    return None
            # Fallback if no request context
            if hasattr(obj.image, 'url'):
                return f"http://localhost:8000{obj.image.url}"
            elif isinstance(obj.image, str):
                return f"http://localhost:8000{obj.image}"
        
        # If no main image, return first from additional_images
        if obj.additional_images and len(obj.additional_images) > 0:
            return obj.additional_images[0]
        return None
    
    def get_category_name(self, obj):
        return obj.category.name if obj.category else None

    def get_subcategory_name(self, obj):
        return obj.subcategory.name if obj.subcategory else None
    
    # Booleans
    insuranceAvailable = serializers.BooleanField(source='insurance_available', required=False)
    deliveryAvailable = serializers.BooleanField(source='delivery_available', required=False)
    isRentToOwn = serializers.BooleanField(source='is_rent_to_own', required=False)
    tryBeforeBuy = serializers.BooleanField(source='try_before_buy', required=False)
    hygieneCertified = serializers.BooleanField(source='hygiene_certified', required=False)
    
    # Extra
    weekendRate = serializers.DecimalField(source='weekend_rate', max_digits=10, decimal_places=2, required=False, allow_null=True)
    safetyNote = serializers.CharField(source='safety_note', required=False, allow_null=True)
    damageWaiver = serializers.DecimalField(source='damage_waiver', max_digits=10, decimal_places=2, required=False, allow_null=True)
    securityDeposit = serializers.DecimalField(source='security_deposit', max_digits=10, decimal_places=2, required=False)
    blockedDates = serializers.JSONField(source='blocked_dates', required=False)

    class Meta:
        model = Listing
        fields = (
            'id', 'title', 'category', 'category_name', 'subcategory', 'subcategory_name', 'description', 
            'dailyRate', 'image', 'images', 
            'lenderId', 'location', 'rating', 'reviewCount',
            'specs', 'accessories', 'securityDeposit', 'blockedDates',
            'insuranceAvailable', 'deliveryAvailable', 'isRentToOwn', 'tryBeforeBuy',
            'weekendRate', 'hygieneCertified', 'kitIncludes', 'safetyNote', 'damageWaiver',
            'status', 'created_at'
        )
        read_only_fields = ('owner', 'slug', 'created_at', 'rating', 'review_count')

    # Mapping 'additional_images' to 'images' for frontend
    images = serializers.JSONField(source='additional_images', required=False)

    def create(self, validated_data):
        request = self.context.get('request')
        validated_data['owner'] = request.user
        
        # Handle image field - if it's a blob URL or string URL, move it to additional_images
        # The 'image' field in validated_data would be from the ImageField, but we're sending blob URLs
        # which should go to additional_images instead
        if 'image' in validated_data:
            image_value = validated_data.pop('image')
            # If it's a blob URL or regular URL string, add to additional_images
            if isinstance(image_value, str) and (image_value.startswith('blob:') or image_value.startswith('http')):
                if 'additional_images' not in validated_data:
                    validated_data['additional_images'] = []
                if image_value not in validated_data['additional_images']:
                    validated_data['additional_images'].insert(0, image_value)
            # Otherwise, it's a file upload, keep it as image
            elif image_value:
                validated_data['image'] = image_value
        
        # Ensure additional_images is a list and not empty strings
        if 'additional_images' in validated_data:
            if not isinstance(validated_data['additional_images'], list):
                validated_data['additional_images'] = [validated_data['additional_images']] if validated_data['additional_images'] else []
            # Filter out empty strings
            validated_data['additional_images'] = [img for img in validated_data['additional_images'] if img]
        
        # Ensure specs is a dict, not None
        if 'specs' in validated_data and validated_data['specs'] is None:
            validated_data['specs'] = {}
        
        # Ensure accessories is a list
        if 'accessories' in validated_data and not isinstance(validated_data['accessories'], list):
            validated_data['accessories'] = [validated_data['accessories']] if validated_data['accessories'] else []
        
        # Use status from request if provided, otherwise default to PENDING
        if 'status' not in validated_data:
            validated_data['status'] = 'PENDING' # Default to pending review
        
        # Ensure price_day exists (should be mapped from dailyRate by serializer)
        if 'price_day' not in validated_data:
            # This shouldn't happen if serializer is working correctly, but add fallback
            raise serializers.ValidationError({'dailyRate': 'This field is required.'})
        
        return super().create(validated_data)

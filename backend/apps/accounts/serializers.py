from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model

User = get_user_model()

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password', 'role', 'phone_number')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
            role=validated_data.get('role', 'RENTER'),
            phone_number=validated_data.get('phone_number', '')
        )
        return user

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Custom serializer that allows login with email or username"""
    username_field = 'username'
    
    def validate(self, attrs):
        # Get the input value (could be email or username)
        username_or_email = attrs.get('username', '').strip()
        
        # Check if it looks like an email (contains @)
        if '@' in username_or_email:
            # Try to find user by email
            try:
                user = User.objects.get(email=username_or_email)
                # Replace with actual username for authentication
                attrs['username'] = user.username
            except User.DoesNotExist:
                # User with this email doesn't exist
                # Let parent validation handle the error
                pass
        # If it doesn't contain @, treat it as username (default behavior)
        
        # Call parent validation with the correct username
        return super().validate(attrs)

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'role', 'phone_number', 'is_verified', 'avatar')
        read_only_fields = ('role', 'is_verified')

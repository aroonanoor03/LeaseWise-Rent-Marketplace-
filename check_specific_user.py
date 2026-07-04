import os
import django
import sys

# Setup Django Environment
sys.path.append(r'C:\Users\hp\Desktop\LeaseWise\backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

print("--- Checking Specific User ---")
try:
    user = User.objects.get(username="zulaikha")
    print(f"User FOUND: Username='{user.username}', Email='{user.email}'")
except User.DoesNotExist:
    print("User 'zulaikha' NOT FOUND.")

try:
    user_email = User.objects.get(email="zulaikha123@gmail.com")
    print(f"Email FOUND: Username='{user_email.username}'")
except User.DoesNotExist:
    print("Email 'zulaikha123@gmail.com' NOT FOUND.")

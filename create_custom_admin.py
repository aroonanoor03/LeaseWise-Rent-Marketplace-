import os
import django
import sys

# Setup Django Environment
sys.path.append(os.path.join(os.getcwd(), 'backend'))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()

email = "aroonanoor@gmail.com"
password = "aroonanoor"
username = "aroonanoor"  # Assuming username is required or derived

try:
    if User.objects.filter(email=email).exists():
        user = User.objects.get(email=email)
        print(f"User {email} found. Updating password and permissions...")
        user.set_password(password)
        user.is_staff = True
        user.is_superuser = True
        user.save()
        print("Updated successfully.")
    else:
        print(f"User {email} not found. Creating...")
        User.objects.create_superuser(username=username, email=email, password=password)
        print("Created successfully.")

except Exception as e:
    print(f"Error: {e}")

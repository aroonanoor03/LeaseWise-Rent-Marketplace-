import os
import django
import sys

# Setup Django Environment
sys.path.append(r'C:\Users\hp\Desktop\LeaseWise\backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

print("--- Checking Users ---")
users = User.objects.all().values('id', 'username', 'email')
for u in users:
    print(u)

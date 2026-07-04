import os
import django
import sys

# Setup Django Environment
sys.path.append(r'C:\Users\hp\Desktop\LeaseWise\backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.store.models import Category

SCHEMES_TO_DELETE = ["Gaming", "Gaming PCs"]

print("--- Deleting Categories ---")
for name in SCHEMES_TO_DELETE:
    try:
        # Try finding exact match
        cats = Category.objects.filter(name__iexact=name)
        if cats.exists():
            count = cats.count()
            cats.delete()
            print(f"Deleted {count} categories named '{name}'.")
        else:
            print(f"Category '{name}' not found.")
    except Exception as e:
        print(f"Error deleting '{name}': {e}")
            
print("Done.")

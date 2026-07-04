
from apps.store.models import Listing
from apps.store.serializers import ListingSerializer
import traceback

print("Checking Listings...")
listings = Listing.objects.all()
print(f"Found {listings.count()} listings.")

for l in listings[:5]:
    try:
        print(f"Serializing {l.title} (ID: {l.id})...")
        s = ListingSerializer(l)
        print(s.data['id']) # Access data to trigger serialization
    except Exception as e:
        print(f"FAILED on {l.title}: {e}")
        traceback.print_exc()

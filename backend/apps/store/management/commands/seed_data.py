from django.core.management.base import BaseCommand
import json
import os
from apps.store.models import Listing, Category
from django.contrib.auth import get_user_model
from django.utils.text import slugify
from decimal import Decimal

User = get_user_model()

class Command(BaseCommand):
    help = 'Seeds the database with data from fixtures_data.json'

    def handle(self, *args, **options):
        # Locate the JSON file
        json_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))), 'fixtures_data.json')
        
        if not os.path.exists(json_path):
            self.stdout.write(self.style.ERROR(f'File not found: {json_path}'))
            return

        with open(json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        products = data.get('products', [])
        lenders = data.get('lenders', {})
        categories_data = data.get('categories', {})

        self.stdout.write('Seeding Categories...')
        # Clear existing data
        Category.objects.all().delete()

        CATEGORY_IMAGES = {
            "Real Estate": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1000",
            "Gaming": "https://images.unsplash.com/photo-1593305841991-05c29736f0dc?auto=format&fit=crop&q=80&w=1000",
            "Sports & Recreation": "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=1000",
            "Professional & Creative": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000",
            "Vehicles": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000",
            "Outdoors": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1000",
            "Office & Work": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1000",
            "Heavy Equipment": "https://images.unsplash.com/photo-1581094794329-cd56b507d1f5?auto=format&fit=crop&q=80&w=1000",
            "Tools": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&q=80&w=1000",
            "Musical Instruments": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=1000",
            "Entertainment": "https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&q=80&w=1000",
            "Fashion": "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000",
            "Events": "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000",
            "Health & Wellness": "https://images.unsplash.com/photo-1544367563-1219a1a67592?auto=format&fit=crop&q=80&w=1000",
            "Pet Supplies": "https://images.unsplash.com/photo-1450779300047-1b77fb42e4b3?auto=format&fit=crop&q=80&w=1000",
            "Seasonal": "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&q=80&w=1000",
            "Storage Solutions": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000",
            "Beauty": "https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&q=80&w=1000",
            "Fitness": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000",
            "Baby & Kids": "https://images.unsplash.com/photo-1515488042361-25f4682ae2ed?auto=format&fit=crop&q=80&w=1000",
            "Cameras": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000",
            "Furniture": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000"
        }
        
        # Create Categories
        for main_cat_name, subcats in categories_data.items():
            image_url = CATEGORY_IMAGES.get(main_cat_name, "")
            main_cat, _ = Category.objects.get_or_create(
                name=main_cat_name, 
                parent=None, 
                defaults={'image': image_url}
            )
            
            # Update image if it exists but was created without one (optional safety)
            if image_url and not main_cat.image:
                main_cat.image = image_url
                main_cat.save()

            for sub_name in subcats:
                Category.objects.get_or_create(name=sub_name, parent=main_cat)
        
        self.stdout.write('Seeding Lenders (Users)...')
        # Create Users from Lenders
        lender_user_map = {}
        for lender_id, lender_data in lenders.items():
            # Use email or username. Assuming lender_id as username for uniqueness
            email = f"{lender_id}@leasewise.pk"
            user, created = User.objects.get_or_create(username=lender_id, defaults={
                'email': email,
                'first_name': lender_data['name']
            })
            if created:
                user.set_password('password123')
                user.save()
            lender_user_map[lender_id] = user

        self.stdout.write('Seeding Listings...')
        # Clear existing listings to avoid duplicates when changing slug logic
        Listing.objects.all().delete()
        
        # Create Listings
        for product in products:
            try:
                # Find Category and Subcategory
                category = Category.objects.filter(name=product.get('category')).first()
                subcategory = Category.objects.filter(name=product.get('subcategory'), parent=category).first()
                
                lender_id = product.get('lenderId')
                owner = lender_user_map.get(lender_id)
                
                if not owner:
                    # Fallback if lender not found (should not happen if mock data is consistent)
                    owner = User.objects.first() 

                if not owner:
                     self.stdout.write(self.style.WARNING(f"Skipping product {product.get('title')}: No owner found"))
                     continue
                
                # Use Mock ID as slug to preserve links
                slug = product.get('id')
                # If slug is missing (unlikely), fallback to title
                if not slug:
                    slug = slugify(product.get('title'))
                
                # Prepare Data
                listing_data = {
                    'owner': owner,
                    'category': category,
                    'subcategory': subcategory,
                    'title': product.get('title'),
                    'description': product.get('description'),
                    'price_day': Decimal(str(product.get('dailyRate'))),
                    # Optional pricing
                    'security_deposit': Decimal(str(product.get('securityDeposit') or 0)),
                    'weekend_rate': Decimal(str(product.get('weekendRate'))) if product.get('weekendRate') else None,
                    'damage_waiver': Decimal(str(product.get('damageWaiver'))) if product.get('damageWaiver') else None,
                    
                    # Media
                    # image field expects a file, but we have URL. 
                    # For now, we can't easily download. 
                    # We might need to store the URL in a separate text field or 
                    # just rely on `additional_images` for now if `image` is ImageField.
                    # Or hack: `image` field in Django is usually a path. If we assume frontend handles URLs, 
                    # we might encounter issues with `image.url`.
                    # Let's put the main image in `additional_images` first slot or just leave `image` empty/null 
                    # and rely on a frontend check. 
                    # actually, our model has `additional_images` as JSON. 
                    # Let's save the main image URL there too.
                    'additional_images': [product.get('image')] + (product.get('images') or []),
                    
                    'specs': product.get('specs', {}),
                    'accessories': product.get('accessories', []),
                    'location': product.get('location', 'Unknown'),
                    'rating': product.get('rating', 0),
                    'review_count': product.get('reviewCount', 0),
                    
                    # Booleans
                    'insurance_available': product.get('insuranceAvailable', False),
                    'delivery_available': product.get('deliveryAvailable', False),
                    'is_rent_to_own': product.get('isRentToOwn', False),
                    'try_before_buy': product.get('tryBeforeBuy', False),
                    'hygiene_certified': product.get('hygieneCertified', False),
                    
                    'status': 'ACTIVE',
                    'safety_note': product.get('safetyNote'),
                    'kit_includes': product.get('kitIncludes', [])
                }
                
                # Create or Update
                Listing.objects.update_or_create(
                    slug=slug,
                    defaults=listing_data
                )
            except Exception as e:
                 self.stdout.write(self.style.ERROR(f"Error seeding {product.get('title')}: {e}"))

        self.stdout.write(self.style.SUCCESS(f'Successfully seeded {len(products)} products'))

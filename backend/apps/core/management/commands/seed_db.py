import json
import os
import requests
from django.core.management.base import BaseCommand
from django.conf import settings
from django.core.files.base import ContentFile
from django.contrib.auth import get_user_model
from apps.store.models import Category, Listing

User = get_user_model()

class Command(BaseCommand):
    help = 'Seeds the database with mock data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding database...')
        
        # 1. Categories
        CATEGORY_HIERARCHY = {
            'Real Estate': ['Vacation Rentals', 'Mid-Term Rentals', 'Office Space', 'Meeting Rooms', 'Retail Space', 'Party Venues', 'Film Locations', 'Storage Units', 'Parking'],
            'Gaming': ['Consoles', 'Games', 'Premium Gaming Gear', 'Streaming & Content Creation', 'Gaming Accessories', 'Simulators'],
            'Sports & Recreation': ['Bicycles', 'Water Sports', 'Winter Sports', 'Team Sports', 'Golf', 'Boxing & MMA', 'Agility Training'],
            'Professional & Creative': ['Photography Lighting', 'Video Equipment', '3D Printers', 'Art Supplies', 'Skill Development Kits'],
            'Vehicles': ['Cars', 'Bikes', 'Scooters & E-bikes', 'RVs & Campervans', 'Trailers', 'Boats', 'Watercraft', 'Roof Racks', 'ATVs & Dirt Bikes', 'Auto Enthusiast Gear'],
            'Outdoors': ['Camping', 'Grills & BBQ', 'Lawn & Garden', 'Hiking Gear', 'Camp Kitchen', 'Fishing Gear', 'Paintball & Airsoft'],
            'Office & Work': ['Office Furniture', 'Presentation Equipment', 'Conference Room Sets', 'Printers & Scanners', 'Workstations'],
            'Heavy Equipment': ['Construction Machinery', 'Specialized Tools', 'Gardening Equipment', 'Cleaning Machines', 'Moving Equipment', 'Welding & Generators'],
            'Tools': ['Power Tools', 'Equipment', 'Workshop & Garage', 'Automotive Tools', 'Home Improvement'],
            'Musical Instruments': ['Guitars', 'Keyboards', 'Drums & Percussion', 'DJ & Turntables', 'PA Systems'],
            'Entertainment': ['Board Games & Puzzles', 'Karaoke', 'VR Headsets', 'Streaming Equipment', 'Home Theater', 'Hobbies & Collecting'],
            'Fashion': ['Evening Wear', 'Bridal', 'Groom', 'Designer Handbags & Accessories', 'Jewelry & Watches', 'Maternity & Nursing Wear', 'Costumes & Cosplay', 'Cultural Wear', 'Men\'s Formal', 'Men\'s Casual', 'Men\'s Costumes'],
            'Events': ['Decor', 'Wedding Supplies', 'Party Kits', 'Party Equipment', 'Photo Booths', 'Audio & Lighting', 'Tents & Canopies', 'Fun & Games', 'Bachelor Party', 'Man Cave', 'Tailgating'],
            'Health & Wellness': ['Mobility', 'Patient Care', 'Wellness & Recovery', 'Massage & Therapy', 'Meditation', 'Physical Therapy'],
            'Pet Supplies': ['Carriers & Travel', 'Grooming', 'Playpens', 'Furniture'],
            'Seasonal': ['Holiday Decorations', 'Seasonal Tools', 'Patio Furniture'],
            'Storage Solutions': ['Storage Containers', 'Shelving Units'],
            'Beauty': ['Hair & Styling', 'High-End Tools', 'Makeup Kits & Lashes', 'Spa & Skincare Devices'],
            'Fitness': ['Cardio', 'Strength', 'Women\'s Wellness', 'Home Gym', 'Recovery Tools'],
            'Baby & Kids': ['Gear', 'Girls\' Play & Dress-Up', 'Boys\' Active Play', 'Educational & Building', 'Robotics'],
            'Cameras': ['Vintage', 'Action Cameras', 'Drones'],
            'Furniture': ['Seating'],
            'Gaming PCs': ['Desktops']
        }
        
        for parent_name, children in CATEGORY_HIERARCHY.items():
            parent, _ = Category.objects.get_or_create(name=parent_name)
            for child_name in children:
                Category.objects.get_or_create(name=child_name, parent=parent)
        
        self.stdout.write(self.style.SUCCESS('Categories seeded.'))

        # 2. Users (Lenders) with detailed info
        lenders_data = {
            "lender_1": {
                "name": "Ali Khan", 
                "location": "DHA Phase 6, Lahore",
                "image": "https://i.pravatar.cc/150?u=lender_1"
            },
            "lender_2": {
                "name": "Sana Ahmed", 
                "location": "F-10, Islamabad",
                "image": "https://i.pravatar.cc/150?u=lender_2"
            },
            "lender_3": {
                "name": "Lender Three", 
                "location": "Karachi",
                "image": "https://i.pravatar.cc/150?u=lender_3"
            },
            "lender_4": {
                "name": "Lender Four", 
                "location": "Lahore",
                "image": "https://i.pravatar.cc/150?u=lender_4"
            },
        }

        # Create a default superuser if needed
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@example.com', 'admin')
            self.stdout.write('Created superuser: admin/admin')

        lender_map = {}
        for lender_id, data in lenders_data.items():
            username = data['name'].lower().replace(' ', '_').replace('.', '')
            user, created = User.objects.get_or_create(username=username)
            if created:
                user.first_name = data['name'].split()[0]
                user.last_name = " ".join(data['name'].split()[1:]) if len(data['name'].split()) > 1 else ""
                user.set_password('password123')
                user.is_verified = True
                user.role = 'OWNER'
                # Download avatar
                if data.get('image'):
                    try:
                        resp = requests.get(data['image'])
                        if resp.status_code == 200:
                            user.avatar.save(f"{username}_avatar.jpg", ContentFile(resp.content), save=False)
                    except Exception as e:
                        self.stdout.write(self.style.WARNING(f"Could not download avatar for {username}: {e}"))
                user.save()
            lender_map[lender_id] = user
        
        self.stdout.write(self.style.SUCCESS('Users seeded.'))

        # 3. Products
        fixtures_path = os.path.join(settings.BASE_DIR, 'fixtures_data.json')
        if not os.path.exists(fixtures_path):
             self.stdout.write(self.style.ERROR(f'Fixtures file not found at {fixtures_path}'))
             return

        with open(fixtures_path, 'r') as f:
            data = json.load(f)
            products = data.get('products', [])

        for p in products:
            # Find category
            try:
                cat = Category.objects.get(name=p['category'], parent__isnull=True)
            except Category.DoesNotExist:
                # If category not found in hierarchy, create it
                cat = Category.objects.create(name=p['category'])
            
            subcat = None
            if p.get('subcategory'):
                 subcat, _ = Category.objects.get_or_create(name=p['subcategory'], parent=cat)

            # Find owner
            lender_id = p.get('lenderId')
            owner = lender_map.get(lender_id)
            if not owner:
                owner = User.objects.first() # Fallback to admin or first user

            # Create Listing
            defaults = {
                'description': p.get('description', ''),
                'price_day': p.get('dailyRate', 0),
                'owner': owner,
                'category': cat,
                'subcategory': subcat,
                # 'additional_images': p.get('images', []), # Assign logic below
                'specs': p.get('specs', {}),
                'accessories': p.get('accessories', []),
                'security_deposit': p.get('securityDeposit', 0),
                'location': p.get('location', ''),
                'status': 'ACTIVE',
                'insurance_available': p.get('insuranceAvailable', False),
                'delivery_available': p.get('deliveryAvailable', False),
                'is_rent_to_own': p.get('isRentToOwn', False),
                'try_before_buy': p.get('tryBeforeBuy', False),
                'hygiene_certified': p.get('hygieneCertified', False),
                'weekend_rate': p.get('weekendRate'),
                'safety_note': p.get('safetyNote'),
                'damage_waiver': p.get('damageWaiver'),
                'rating': p.get('rating', 0),
                'review_count': p.get('reviewCount', 0),
                'kit_includes': p.get('kitIncludes', []),
            }
            
            listing, created = Listing.objects.update_or_create(
                title=p['title'],
                defaults=defaults
            )

            # Handle Images
            # Logic: If created or image is missing, try to download main image
            # and set additional_images
            if created or not listing.image:
                img_url = p.get('image')
                if img_url:
                    try:
                        # self.stdout.write(f"Downloading image for {listing.title}...")
                        resp = requests.get(img_url, timeout=10)
                        if resp.status_code == 200:
                            fname = f"{listing.slug}_main.jpg"
                            listing.image.save(fname, ContentFile(resp.content), save=True)
                    except Exception as e:
                        self.stdout.write(self.style.WARNING(f"Failed to download image for {listing.title}: {e}"))
            
            listing.additional_images = p.get('images', [])
            listing.save()
            
        self.stdout.write(self.style.SUCCESS(f'Seeded {len(products)} products and verified categories/users.'))

from django.db import models
from django.conf import settings
from django.utils.text import slugify

class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True, blank=True)
    parent = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='children')
    image = models.ImageField(upload_to='categories/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        verbose_name_plural = "Categories"

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.name)
            slug = base_slug
            counter = 1
            while Category.objects.filter(slug=slug).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name

class Listing(models.Model):
    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='listings')
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True)
    title = models.CharField(max_length=255)
    description = models.TextField()
    price_day = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(upload_to='listings/', blank=True, null=True)
    additional_images = models.JSONField(default=list, blank=True)
    
    # Fields required by seed_db
    weekend_rate = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    damage_waiver = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    security_deposit = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    safety_note = models.TextField(blank=True, null=True)
    kit_includes = models.JSONField(default=list, blank=True)
    specs = models.JSONField(default=dict, blank=True)
    
    status = models.CharField(max_length=20, default='ACTIVE')
    location = models.CharField(max_length=255, default='Unknown')

    # Compatibility Fields
    subcategory = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='subcategory_listings')
    view_count = models.IntegerField(default=0)
    try_before_buy = models.BooleanField(default=False)
    is_rent_to_own = models.BooleanField(default=False)
    delivery_available = models.BooleanField(default=False)
    
    # More seed compat
    insurance_available = models.BooleanField(default=False)
    rating = models.FloatField(default=0.0)
    review_count = models.IntegerField(default=0)
    
    accessories = models.JSONField(default=list, blank=True)
    hygiene_certified = models.BooleanField(default=False)

    slug = models.SlugField(unique=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.title)
            slug = base_slug
            counter = 1
            # Ensure unique slug
            while Listing.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title

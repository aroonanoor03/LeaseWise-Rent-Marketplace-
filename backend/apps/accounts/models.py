from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = "ADMIN", "Admin"
        RENTER = "RENTER", "Renter"
        OWNER = "OWNER", "Owner"

    role = models.CharField(max_length=50, choices=Role.choices, default=Role.RENTER)
    phone_number = models.CharField(max_length=15, blank=True, null=True)
    avatar = models.ImageField(upload_to="avatars/", blank=True, null=True)
    is_verified = models.BooleanField(default=False)

    def __str__(self):
        return self.username

from django.db import models
from django.conf import settings

class Dispute(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()

class Notification(models.Model):
    message = models.CharField(max_length=255)

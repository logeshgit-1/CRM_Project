from django.db import models

class Lead(models.Model):
    name = models.CharField(max_length=100)
    mobile = models.CharField(max_length=10)
    email = models.EmailField()
    course = models.CharField(max_length=100)
    branch = models.CharField(max_length=100)
    source = models.CharField(max_length=100)
    status = models.CharField(max_length=50)
    priority = models.CharField(max_length=20)
    notes = models.TextField()
    followup_date = models.DateField()
    followup_time = models.TimeField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
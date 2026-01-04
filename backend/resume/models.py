from django.db import models

# Create your models here.
from django.db import models

class About(models.Model):
    description = models.TextField()

class Skill(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100)

class Experience(models.Model):
    role = models.CharField(max_length=200)
    company = models.CharField(max_length=200)
    start = models.DateField()
    end = models.DateField(null=True, blank=True)
    description = models.TextField()

class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    stack = models.CharField(max_length=200)
    link = models.URLField(null=True, blank=True)

class Contact(models.Model):
    email = models.EmailField()
    github = models.URLField()
    linkedin = models.URLField()
    
class ResumePDF(models.Model):
    file = models.FileField(upload_to="resume/")
    uploaded_at = models.DateTimeField(auto_now_add=True)
    def __str__(self):
        return f"Resume uploaded at {self.uploaded_at}"

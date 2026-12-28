from django.db import models
from django.utils.text import slugify
class Property(models.Model):
 CATEGORY=[("Apartment","Apartment"),("House","House"),("Land","Land"),("Commercial","Commercial")]
 STATUS=[("For Sale","For Sale"),("For Rent","For Rent"),("Off Plan","Off Plan"),("Sold","Sold")]
 title=models.CharField(max_length=180); slug=models.SlugField(unique=True,blank=True); category=models.CharField(max_length=30,choices=CATEGORY,default="Apartment"); status=models.CharField(max_length=30,choices=STATUS,default="For Sale"); location=models.CharField(max_length=120); price=models.DecimalField(max_digits=14,decimal_places=2,null=True,blank=True); bedrooms=models.PositiveSmallIntegerField(default=0); bathrooms=models.PositiveSmallIntegerField(default=0); area=models.CharField(max_length=50,blank=True); image_url=models.URLField(blank=True); summary=models.CharField(max_length=240,blank=True); description=models.TextField(blank=True); featured=models.BooleanField(default=False); available=models.BooleanField(default=True); created_at=models.DateTimeField(auto_now_add=True)
 class Meta: ordering=["-featured","-created_at"]
 def save(self,*args,**kwargs):
  if not self.slug:self.slug=slugify(self.title)
  super().save(*args,**kwargs)
 def __str__(self):return self.title
class Enquiry(models.Model):
 name=models.CharField(max_length=120); email=models.EmailField(); phone=models.CharField(max_length=40,blank=True); interest=models.CharField(max_length=180,blank=True); message=models.TextField(); created_at=models.DateTimeField(auto_now_add=True); contacted=models.BooleanField(default=False)
 class Meta: ordering=["-created_at"]
 def __str__(self):return f"{self.name} — {self.created_at:%d %b %Y}"

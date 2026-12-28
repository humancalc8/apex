from django.contrib import admin
from .models import Property,Enquiry
@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
 list_display=("title","category","status","location","price","featured","available");list_filter=("category","status","featured","available");search_fields=("title","location");prepopulated_fields={"slug":("title",)}
@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
 list_display=("name","email","phone","created_at","contacted");list_filter=("contacted",);search_fields=("name","email","phone")

from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages
from django.db.models import Q
from django.http import HttpResponse
from .models import Property, Enquiry
def home(request): return render(request,"core/home.html",{"featured":Property.objects.filter(available=True,featured=True)[:6]})
def properties(request):
 qs=Property.objects.filter(available=True); q=request.GET.get("q","").strip(); category=request.GET.get("category",""); status=request.GET.get("status","")
 if q: qs=qs.filter(Q(title__icontains=q)|Q(location__icontains=q)|Q(summary__icontains=q))
 if category: qs=qs.filter(category=category)
 if status: qs=qs.filter(status=status)
 return render(request,"core/properties.html",{"properties":qs,"q":q,"category":category,"status":status,"categories":Property.CATEGORY})
def property_detail(request,slug): return render(request,"core/property_detail.html",{"item":get_object_or_404(Property,slug=slug,available=True)})
def about(request): return render(request,"core/about.html")
def services(request): return render(request,"core/services.html")
def contact(request):
 if request.method=="POST":
  Enquiry.objects.create(name=request.POST.get("name",""),email=request.POST.get("email",""),phone=request.POST.get("phone",""),interest=request.POST.get("interest",""),message=request.POST.get("message","")); messages.success(request,"Thank you. Your enquiry has been received."); return redirect("contact")
 return render(request,"core/contact.html")
def robots(request): return HttpResponse("User-agent: *\\nAllow: /",content_type="text/plain")

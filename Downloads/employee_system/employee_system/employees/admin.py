from django.contrib import admin

from .models import Employee


@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = ("name", "employee_id", "department", "salary", "date_of_employment")
    list_filter = ("department",)
    search_fields = ("name", "employee_id")

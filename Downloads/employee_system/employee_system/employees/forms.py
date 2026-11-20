from django import forms

from .models import Employee


class EmployeeForm(forms.ModelForm):
    class Meta:
        model = Employee
        fields = ["name", "department", "employee_id", "salary", "date_of_employment"]

    def clean_name(self):
        return " ".join(self.cleaned_data["name"].split())

    def clean_employee_id(self):
        return self.cleaned_data["employee_id"].strip().upper()

from django.core.validators import MinValueValidator
from django.db import models

DEPARTMENTS = [
    "Administration",
    "Customer Support",
    "Engineering",
    "Finance",
    "Human Resources",
    "Legal",
    "Marketing",
    "Operations",
    "Sales",
]


class Employee(models.Model):
    name = models.CharField(max_length=120)
    department = models.CharField(
        max_length=60, choices=[(d, d) for d in DEPARTMENTS]
    )
    employee_id = models.CharField("Employee ID", max_length=30, unique=True)
    salary = models.DecimalField(
        max_digits=12, decimal_places=2, validators=[MinValueValidator(0)]
    )
    date_of_employment = models.DateField("Date of employment")

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return f"{self.name} ({self.employee_id})"

    @property
    def initials(self):
        parts = self.name.split()
        return "".join(p[0] for p in parts[:2]).upper()

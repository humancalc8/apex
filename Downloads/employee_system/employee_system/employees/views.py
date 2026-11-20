from django.contrib import messages
from django.db.models import Avg, Count, Sum
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST

from .forms import EmployeeForm
from .models import DEPARTMENTS, Employee


def employee_list(request):
    employees = Employee.objects.all()
    totals = employees.aggregate(total=Sum("salary"), average=Avg("salary"))
    departments = (
        employees.values("department")
        .annotate(count=Count("id"))
        .order_by("department")
    )
    context = {
        "employees": employees,
        "headcount": employees.count(),
        "total_salaries": totals["total"] or 0,
        "average_salary": totals["average"] or 0,
        "departments": [
            {"name": d["department"], "count": d["count"]} for d in departments
        ],
        "department_choices": DEPARTMENTS,
    }
    return render(request, "employees/index.html", context)


def _flash_errors(request, form):
    for field, errors in form.errors.items():
        label = form.fields[field].label or field.replace("_", " ").title()
        for error in errors:
            messages.error(request, f"{label}: {error}")


@require_POST
def employee_create(request):
    form = EmployeeForm(request.POST)
    if form.is_valid():
        employee = form.save()
        messages.success(request, f"{employee.name} was added.")
    else:
        _flash_errors(request, form)
    return redirect("employee_list")


@require_POST
def employee_update(request, pk):
    employee = get_object_or_404(Employee, pk=pk)
    form = EmployeeForm(request.POST, instance=employee)
    if form.is_valid():
        form.save()
        messages.success(request, f"{employee.name} was updated.")
    else:
        _flash_errors(request, form)
    return redirect("employee_list")


@require_POST
def employee_delete(request, pk):
    employee = get_object_or_404(Employee, pk=pk)
    name = employee.name
    employee.delete()
    messages.success(request, f"{name} was removed.")
    return redirect("employee_list")

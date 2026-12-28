# ApexHaven Investment — Django website starter

A premium, responsive real-estate website using **white, gold and olive green**. Built with Django templates, HTML, CSS and vanilla JavaScript.

## Run locally (Windows PowerShell)
```powershell
cd path\to\apexhaveninvestment
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
Open http://127.0.0.1:8000 and manage properties/enquiries at http://127.0.0.1:8000/admin/.

## Add properties
In Django admin, add a Property, set `Available`, choose a category/status, and tick `Featured` to show it on the homepage. Add a publicly accessible `Image URL` for each real listing. The included generated image is a visual placeholder, not a verified ApexHaven listing.

## Before going live
- Replace `+254 [Company Phone]` with the company's verified phone number.
- Confirm the exact company address, social links, services, legal details and property claims.
- Replace placeholder imagery with licensed photos of the actual properties.
- Set `DJANGO_DEBUG=False`, a strong `DJANGO_SECRET_KEY`, and production `DJANGO_ALLOWED_HOSTS`.
- Configure HTTPS, static file serving, database backups, email delivery and spam protection for enquiries.
- Set up XML sitemap and Google Search Console after deployment. Update canonical/OG metadata if the production URL changes.

## Notes
This is a functional starter, not a deployed website. Property detail pages, property filtering, admin-managed listings and enquiry capture are included. Payment, CRM, map integrations and email notifications are not configured.

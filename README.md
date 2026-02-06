Prateeksha Bhandarkar & Associates – Official Website

This is a Python Django full-stack website built for a Chartered Accountant firm.

Tech Used
- Python
- Django 4.2.x
- MySQL (PyMySQL)
- HTML, CSS
- Bootstrap 5
- JavaScript & AJAX
- Virtual Environment (venv)

--------------------------------------------------

How to Run the Project (Local)

1. Create virtual environment

python -m venv venv

2. Activate virtual environment

Windows:
venv\Scripts\activate

Mac / Linux:
source venv/bin/activate

3. Install requirements

pip install -r requirements.txt

4. Create MySQL database

Create a database named:
ca_website_db

5. Update database credentials in:
core/settings.py

6. Run migrations

python manage.py makemigrations
python manage.py migrate

7. Create admin user

python manage.py createsuperuser

8. Run server

python manage.py runserver

Open site:
http://127.0.0.1:8000/

Admin panel:
http://127.0.0.1:8000/admin/

--------------------------------------------------

Admin Panel Notes

- SiteSetting:
  Only one record should exist.
  Controls firm name, address, email, phone.

- Services & Industries:
  Shown on homepage and navbar.

- Contact Messages:
  Saved automatically.
  Read-only in admin.

--------------------------------------------------

Contact Form

- Uses AJAX
- CSRF protected
- Server-side validation
- Messages stored in database

--------------------------------------------------

Map & Address

- Google Maps embed
- Address updates dynamically from SiteSetting
- Share button works on mobile and desktop

--------------------------------------------------

Deployment (Later)

For AWS deployment later:
- Set DEBUG = False
- Use environment variables
- Update ALLOWED_HOSTS
- Use Gunicorn + Nginx

--------------------------------------------------

Project Status

✔ Development complete  
✔ Stable  
✔ Ready for deployment later

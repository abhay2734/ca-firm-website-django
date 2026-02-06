Prateeksha Bhandarkar & Associates – Official Website

A production-deployed full-stack web application developed for a Chartered Accountant firm using Python and Django. The application is live, hosted on AWS, and actively maintained.

Live Website

https://prateekshabhandarkarandassociates.com/

Tech Stack

Python, Django 4.2.x, MySQL (PyMySQL), HTML, CSS, Bootstrap 5, JavaScript, AJAX, AWS EC2, Nginx, Gunicorn, Git, Virtual Environment (venv)

Project Overview

The application provides a professional web presence for a Chartered Accountant firm with dynamic firm information, services and industries management, and an enquiry/contact system. The backend is built using Django with MySQL, while the frontend uses standard web technologies with AJAX for dynamic interactions.

Deployment & Infrastructure

The application is deployed on AWS EC2 (Ubuntu 22.04) using Nginx as a reverse proxy and Gunicorn as the WSGI application server. A custom domain is configured via GoDaddy with HTTPS enabled using Let’s Encrypt and automatic certificate renewal. The production database runs on Amazon RDS (MySQL). Static and media files are served through Nginx. Environment variables are used for managing sensitive configuration, and automated database backups are configured using cron.

Security & Configuration

Production configuration includes DEBUG disabled, secure CSRF and session cookies enabled, configured ALLOWED_HOSTS and CSRF_TRUSTED_ORIGINS, HTTPS enforcement, and standard Django security best practices.

Key Features

Dynamic firm details, services, and industries managed via Django Admin

AJAX-based contact form with CSRF protection and server-side validation

Contact messages stored securely in the database

Google Maps integration with dynamic address updates

Responsive user interface built using Bootstrap

Local Setup (Development)

Create and activate a virtual environment:

python -m venv venv
venv\Scripts\activate   # Windows
source venv/bin/activate   # macOS/Linux


Install dependencies:

pip install -r requirements.txt


Create a MySQL database:

ca_website_db


Configure environment variables in a .env file:

DJANGO_SECRET_KEY=your_secret_key
DB_NAME=ca_website_db
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=3306


Apply migrations and create admin user:

python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser


Run the development server:

python manage.py runserver


Access the application:

Site: http://127.0.0.1:8000/

Admin: http://127.0.0.1:8000/admin/

Admin Panel

The admin panel manages firm-wide settings through a single SiteSetting record, including firm name, address, email, and phone number. Services and industries are managed dynamically and displayed across the website. Contact messages are stored automatically and are read-only in the admin panel.

What I Gained From This Project

Practical experience in building, deploying, and maintaining a production Django application, working with AWS infrastructure, configuring Nginx and Gunicorn, managing MySQL databases, handling production security settings, and maintaining a live system.

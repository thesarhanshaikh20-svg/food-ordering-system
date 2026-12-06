# FoodHub – Online Food Ordering System

FoodHub is a full-stack online food ordering web application built to make food ordering simple and convenient. Customers can browse food items, manage their cart, place orders, and track their order status. Admins can manage food items, categories, customers, and orders through an admin dashboard.

## Features

### Customer Features
- User registration and login
- Browse food items and categories
- View food details
- Add, update, and remove cart items
- Place food orders
- View personal order history
- Track order status
- Customer dashboard
- Contact form

### Admin Features
- Admin dashboard and statistics
- Food management (Create, Read, Update, Delete)
- Category management
- View and manage customer orders
- Update order status
- Archive and restore orders
- View customer information

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Python
- Django
- Django REST Framework

**Database**
- MySQL

## Project Structure

```text
FoodOrderingWebsite/
├── Backend/
│   ├── foodhub/
│   ├── users/
│   ├── foods/
│   ├── categories/
│   ├── orders/
│   ├── payments/
│   ├── contact/
│   ├── requirements.txt
│   └── manage.py
├── Frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/thesarhanshaikh20-svg/food-ordering-system.git
cd food-ordering-system
```

### 2. MySQL Database Setup

Start your MySQL server and create the database:

```sql
CREATE DATABASE foodhub_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Make sure your MySQL username and password have permission to access this database.

### 3. Backend Setup

Open a terminal:

```bash
cd Backend
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `Backend` directory with these variables:

```env
DJANGO_SECRET_KEY=your-secret-key
DB_NAME=foodhub_db
DB_USER=your-mysql-username
DB_PASSWORD=your-mysql-password
DB_HOST=localhost
DB_PORT=3307
```

Replace the example values with your own configuration. Generate a strong, unique Django secret key. Never upload your actual `.env` file or credentials to GitHub.

Run database migrations:

```bash
python manage.py migrate
```

Create an admin account:

```bash
python manage.py createsuperuser
```

Start the backend server:

```bash
python manage.py runserver
```

Backend runs at `http://127.0.0.1:8000/`.

### 4. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal (usually `http://localhost:5173/`).

## Testing

Run backend automated tests:

```bash
cd Backend
python manage.py test
```

Build the frontend:

```bash
cd Frontend
npm run build
```

## Project Status

- Backend automated test suite successfully passed.
- Frontend production build successfully completed.
- Customer and admin features implemented.
- Online payment gateway integration is not included.

## Developer

**Developed by Sarhan**

---

**FoodHub – Online Food Ordering System**
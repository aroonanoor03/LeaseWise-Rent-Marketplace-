# 🌿 LeaseWise Rent Marketplace

Welcome to **LeaseWise**, a premium, modern full-stack rental marketplace platform. The platform connects owners (listers) looking to rent out their items with renters looking for short-term or long-term equipment, tools, electronics, or gear.

This repository contains both a high-fidelity React frontend and a robust Django REST Framework backend, along with various utility scripts for administration, testing, and authentication auditing.

---

## 🚀 Tech Stack

### Frontend
- **Framework:** React 18 with TypeScript & Vite
- **Styling:** Tailwind CSS & shadcn/ui components (Radix UI primitives)
- **State & Data Fetching:** TanStack React Query & Axios
- **Routing:** React Router DOM (with protected routing for User and Admin panels)
- **Animations:** Framer Motion for smooth transitions
- **Notifications:** Sonner & Toast UI components
- **Forms & Validation:** React Hook Form & Zod

### Backend
- **Framework:** Django 4.2+ & Django REST Framework (DRF)
- **Authentication:** JSON Web Tokens (JWT) via `djangorestframework-simplejwt`
- **CORS Management:** `django-cors-headers`
- **Filtering:** `django-filter`
- **Database:** SQLite (Default for development)
- **Media Processing:** Pillow (for handling user avatars and listing images)

---

## 📂 Project Structure

```text
LeaseWise Rent Marketplace/
├── backend/                    # Django Backend Project
│   ├── apps/                   # Core Django Applications
│   │   ├── accounts/           # User registration, profiles, custom roles
│   │   ├── core/               # Seeding utilities & command integrations
│   │   ├── orders/             # Rental bookings and orders
│   │   ├── store/              # Rental categories and product listings
│   │   └── support/            # Customer tickets, notifications, disputes
│   ├── config/                 # Settings, urls, wsgi/asgi configuration
│   └── manage.py               # Django management utility
├── src/                        # React Frontend Source
│   ├── components/             # Reusable UI components & layouts
│   ├── context/                # AuthContext & global providers
│   ├── hooks/                  # Custom React hooks
│   ├── pages/                  # Views and page screens
│   │   ├── admin/              # Admin Dashboard, listing/user/dispute control
│   │   ├── user/               # User panel (Wallet, Listings, Messages, Wishlist)
│   │   └── ...                 # Public pages (Home, Category, Support, etc.)
│   ├── services/               # API clients & service files
│   ├── main.tsx                # Frontend entrypoint
│   └── App.tsx                 # Routes and layout registration
├── docs/                       # Project specifications and architecture docs
├── requirements.txt            # Python requirements (Root level helper)
├── package.json                # Frontend dependencies & package config
└── *.py (Root)                 # Admin & Auditing Python scripts
```

---

## 🛠️ Installation & Setup

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **Python** (v3.10 or higher)

---

### 2. Backend Setup

Navigate to the `backend/` directory or run from the root using a Python virtual environment:

```sh
# Step 1: Create a virtual environment
python -m venv venv

# Step 2: Activate the virtual environment
# On Windows (Command Prompt)
venv\Scripts\activate
# On Windows (PowerShell)
.\venv\Scripts\activate
# On macOS/Linux
source venv/bin/activate

# Step 3: Install Python dependencies
pip install -r requirements.txt

# Step 4: Run database migrations
python backend/manage.py migrate
```

#### Seeding the Database
To populate the database with dummy categories, listings, and users for testing, run either of the following commands:
```sh
# Seed using core app's command
python backend/manage.py seed_db

# Seed using store app's command
python backend/manage.py seed_data
```

#### Running the Backend Server
```sh
python backend/manage.py runserver 8000
```
The Django API will be accessible at `http://127.0.0.1:8000/api/`.

---

### 3. Frontend Setup

From the root directory of the project, run:

```sh
# Step 1: Install frontend dependencies
npm install

# Step 2: Start the development server
npm run dev
```
The React application will be accessible at `http://localhost:8080` (or the port specified by Vite in the console).

---

## 🔑 Helper & Diagnostic Scripts

A set of Python scripts is located in the root directory for easy administration and system auditing. Make sure your Python virtual environment is activated before running them:

1. **Create Custom Admin / Manage User:**
   ```sh
   python create_custom_admin.py
   ```
   *Creates a default superuser account (`aroonanoor / aroonanoor@gmail.com` with password `aroonanoor`) or updates permissions if they already exist.*

2. **Verify JWT Authentication Flow:**
   ```sh
   python verify_auth.py
   ```
   *Tests the backend API registration and login endpoints, outputting JWT acquisition status.*

3. **HTTP Endpoint Auditing:**
   ```sh
   python audit_http.py
   ```
   *Pings all primary frontend pages and backend API endpoints, returning their status codes.*

4. **Connection Diagnostics:**
   ```sh
   python check_conn.py
   ```
   *Verifies database connectivity and tests simple table queries.*

5. **User Audits:**
   - List all users: `python check_users.py`
   - Look up user details: `python check_specific_user.py`

6. **Cleanup:**
   - Delete all category mappings: `python delete_categories.py`

---

## 📡 API Reference Summary

The Django backend exposes endpoints under the `/api/` path:

### Authentication (`/api/auth/` or `apps.accounts.urls`)
- `POST /api/auth/register/` - Register a new user
- `POST /api/auth/login/` - Login and receive Access + Refresh tokens
- `POST /api/auth/token/refresh/` - Refresh expired access token

### Store (`/api/` or `apps.store.urls`)
- `GET /api/categories/` - Retrieve all nested categories
- `GET /api/listings/` - Retrieve listings (supports search & filter)
- `POST /api/listings/` - Create a listing (Renter/Owner role required)
- `GET /api/listings/<id>/` - Retrieve listing details

### Orders & Booking (`/api/` or `apps.orders.urls`)
- `GET /api/orders/` - Retrieve user orders
- `POST /api/orders/` - Book a rental listing

### Support & Disputes (`/api/` or `apps.support.urls`)
- `GET /api/disputes/` - Retrieve list of tickets/disputes
- `POST /api/disputes/` - File a new support issue/dispute
- `GET /api/notifications/` - List user notifications

---

## 🔒 Roles and Access Control
Users can register with one of three roles:
- **RENTER:** Can browse listings, add items to cart, checkout, book rentals, and manage their wallet.
- **OWNER:** Can do everything a Renter can, plus create and manage their own listings, track payouts, and view rental orders of their items.
- **ADMIN:** Full access to the Admin Panel (`/admin`), user accounts control, listing verification, transactions ledger, disputes moderation, and site-wide analytics.

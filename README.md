# Babaji Achar Official (`Bhojnamrit Foods`)

Full-stack e-commerce platform built with **Django 6**, **Django REST Framework**, **PostgreSQL**, and **React 19 + TypeScript + Vite + Tailwind CSS**.

## Architecture
- `backend/`: Django + DRF REST API + PostgreSQL models (`accounts`, `catalog`, `orders`, `logistics`, `blog`, `notifications`, `core`)
- `frontend/`: React + TypeScript + Vite + Tailwind CSS storefront, cart, checkout, order tracking, blog, and admin console
- `docker-compose.yml`: PostgreSQL 16 + Gunicorn Django backend + React frontend

## Run with Docker Compose
```bash
docker compose up --build
```
- Storefront: `http://localhost:5173`
- API: `http://localhost:8000/api/`
- PostgreSQL: `localhost:5433` (container port `5432`)

## Local Setup

### 1. Backend (Django + PostgreSQL)
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Update PostgreSQL credentials in .env (or set USE_SQLITE=1 for quick local dev)
python manage.py migrate
python manage.py seed_babaji_data
python manage.py createsuperuser
python manage.py runserver
```

### 2. Frontend (React + Vite)
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

# Sarafan Shop

Интернет-магазин с красивым интерфейсом и админ-панелью.

## Технологии
- **Backend**: Django 4.2, Django REST Framework
- **Frontend**: React 18, TypeScript, Tailwind CSS (в разработке)
- **База данных**: SQLite
- **Авторизация**: Token-based (Djoser)

## Структура проекта
├ backend/ # Django приложение
  apps/ # Приложения Django (categories, products, cart)
  config/ # Настройки проекта
  users/ # Пользователи
  manage.py
 frontend/ # React приложение (будет добавлено)
 README.md

## Установка и запуск

### Backend
`ash
cd backend
python -m venv venv
# venv\Scripts\activate  # для Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
cd frontend
npm install
npm run dev
API документация
После запуска бэкенда: http://localhost:8000/swagger/

Админ-панель
http://localhost:8000/admin/

Автор
89245095129

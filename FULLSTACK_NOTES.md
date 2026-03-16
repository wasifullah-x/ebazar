# Full Stack Ecommerce Build Notes

## What was implemented
- Django models for categories, products, carts, and orders in the shop app.
- REST API endpoints for catalog, cart operations, orders, and JWT auth.
- React UI wired to the API with a modern landing layout, cart, and order history.
- JWT-based login stored in local storage for authenticated requests.
- Admin registration for product and order management.

## Backend structure
- Models live in shop/models.py.
- Serializers live in shop/serializers.py.
- Views live in shop/views.py.
- Routes live in shop/urls.py and are mounted at /api/.

## API endpoints
- POST /api/auth/register/
- POST /api/auth/token/
- POST /api/auth/token/refresh/
- GET /api/categories/
- GET /api/products/
- GET /api/cart/
- POST /api/cart/items/
- PATCH /api/cart/items/{id}/
- DELETE /api/cart/items/{id}/
- GET /api/orders/
- POST /api/orders/

## How the frontend connects
- The React app uses API_BASE (VITE_API_BASE) to call the Django API.
- Catalog loads first. Authenticated requests load cart and orders.
- Add to cart and place order call the API and refresh the cart state.

## Run instructions
1. Backend
   - e:/Django/.venv/Scripts/python.exe -m pip install -r requirements.txt (if needed)
   - e:/Django/.venv/Scripts/python.exe backend/manage.py makemigrations
   - e:/Django/.venv/Scripts/python.exe backend/manage.py migrate
   - e:/Django/.venv/Scripts/python.exe backend/manage.py createsuperuser
   - e:/Django/.venv/Scripts/python.exe backend/manage.py runserver

2. Frontend
   - cd frontend
   - npm install
   - npm run dev

## Seeding data
- Add categories and products via Django admin at /admin/.
- Use image_url on Category and Product for the UI cards.

# Kiln & Co. — full-stack e-commerce

| Layer | Tech |
|---|---|
| Frontend | React 18, React Router, Vite, plain CSS |
| Backend | Java 17, Spring Boot 3, Spring Web, Spring Data JPA (Hibernate), Spring Security + JWT, Bean Validation |
| Database | MySQL 8 |

## Features
- Browse products with search, category filter and pagination
- Cart (kept in the browser), checkout creates an order
- Register / sign in (BCrypt passwords, JWT, USER and ADMIN roles)
- Order history for the signed-in customer
- Admin screen to add, edit and delete products
- Checkout runs in one transaction with row locks, so stock can't go negative and prices always come from the database

## Run it

**1. Database** – install MySQL 8 and make sure it's running. The `kilnco` database is created automatically.

**2. Backend** (needs JDK 17+ and Maven)
```bash
cd backend
# set your MySQL password if it isn't "root"
export DB_PASSWORD=your_password      # Windows PowerShell: $env:DB_PASSWORD="your_password"
mvn spring-boot:run
```
The API starts on http://localhost:8080. On first start it creates the tables, 3 categories, 10 products and an admin account.

**3. Frontend** (needs Node 18+)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173.

**Admin login:** `admin@kilnco.com` / `admin123` (change this before deploying anywhere).

## API
| Method | Path | Access |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | public |
| GET | /api/products?q=&categoryId=&page=&size= | public |
| GET | /api/products/{id}, /api/categories | public |
| POST | /api/orders | signed in |
| GET | /api/orders | signed in (own orders) |
| POST / PUT / DELETE | /api/admin/products[/{id}] | admin |

## Structure
```
backend/src/main/java/com/kilnco/shop
  config/      security, CORS, demo data seeder
  security/    JWT service and request filter
  model/       JPA entities (User, Category, Product, CustomerOrder, OrderItem)
  repository/  Spring Data repositories
  service/     OrderService (checkout transaction)
  controller/  REST controllers
  dto/ exception/
frontend/src
  pages/ components/ AuthContext.jsx CartContext.jsx api.js styles.css
database/schema.sql   reference schema
```

## Ideas to extend it
Product detail page, order status updates from admin, payment gateway (Stripe test mode), image upload, Flyway migrations, Dockerfile + docker-compose, unit tests with Testcontainers.

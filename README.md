# Product Supplier App

This is a Node.js web application for managing products and suppliers with user authentication. Features include:

- User registration, login, forgot password, and logout (session/cookie-based)
- CRUD operations for suppliers (name, address, phone)
- CRUD operations for products (name, price, quantity, supplier reference)
- Home page with product search and filter by supplier
- Bootstrap-based responsive UI
- RESTful API documentation with Swagger

## Project Structure
- `models/` - Mongoose models for User, Supplier, Product
- `controllers/` - Business logic for authentication, suppliers, products
- `routes/` - Express route definitions
- `middleware/` - Custom middleware (e.g., authentication)
- `views/` - EJS templates (Bootstrap)
- `public/` - Static assets (CSS, JS)
- `.env` - Configuration (not committed)

## Setup
1. Clone the repository
2. Run `npm install`
3. Create a `.env` file (see below)
4. Load sample data: `npm run seed`
5. Start the app: `npm start`

## .env Example
```
PORT=3000
SESSION_SECRET=your_secret
MONGODB_URI=mongodb://localhost:27017/product_supplier_db
NODE_ENV=development
```

## Sample Data
The application includes sample data with:
- **3 Users**: johnsmith, lisawong, marco.rossi (passwords: password123, secure456, italy789)
- **3 Suppliers**: GlobalTech Solutions, Nova Electronics, Alpine Traders
- **5 Products**: Wireless Mouse, Mechanical Keyboard, 4K Monitor, etc.

### Available Scripts
- `npm start` - Start the application
- `npm run dev` - Start with nodemon (auto-restart)
- `npm run seed` - Load sample data
- `npm run test-registration` - Test user registration
- `npm run check-data` - Check database contents
- `npm run kill-port` - Kill processes on port 3000
- `npm run restart` - Kill port and restart server

### Admin Dashboard
Visit `/admin` to manage sample data and view statistics.

## API Documentation
Swagger UI available at `/api-docs` after starting the server.

---

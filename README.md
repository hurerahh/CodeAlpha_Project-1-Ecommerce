# CodeAlpha Project 1: E-Commerce Web Application

A full-stack E-Commerce web application developed as part of the **CodeAlpha Full Stack Development Internship**.

The application allows users to browse products, explore product details, create accounts, log in, manage their shopping carts, place orders, and view their order history.

The project uses the MERN stack with a React frontend, Node.js and Express.js backend, and MongoDB database.

## Project Overview

This application provides a simple online shopping experience with user authentication, product management APIs, shopping cart functionality, and order processing.

### Main Features

- Browse all available products.
- View individual product details.
- Browse products by category.
- Register a new account.
- Log in and log out securely.
- Password hashing using bcrypt.
- JWT-based authentication.
- Add products to the shopping cart.
- Increase or decrease product quantities.
- Remove products from the cart.
- View cart subtotal and total.
- Check available product stock.
- Complete checkout with shipping details.
- Automatically decrease stock after successful order placement.
- View previous orders in My Orders.
- Store product, user, cart, and order information in MongoDB.
- Responsive user interface.
- Sticky navigation bar.

## Technologies Used

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman
- npm

## Project Structure

```text
CodeAlpha_Project-1-Ecommerce/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .env.example
│   ├── seedProducts.js
│   ├── server.js
│   └── package.json
│
├── screenshots/
│
└── README.md
```

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd CodeAlpha_Project-1-Ecommerce
```

### 2. Setup the Backend

Navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
```

Replace the placeholder values with your own MongoDB connection string and JWT secret.

Start the backend:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

API health check:

`http://localhost:5000/api/health`

### 3. Setup the Frontend

Open another terminal and navigate to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Database Configuration

The project uses MongoDB Atlas as its database.

Mongoose is used to connect the Express backend with MongoDB.

The application stores:

- Products
- User accounts
- Shopping carts
- Customer orders

Product information includes name, description, price, category, image, and available stock.

User passwords are hashed before being stored in the database.

## API Endpoints

All API endpoints use the base URL:

`http://localhost:5000/api`

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login user |
| GET | `/auth/me` | Get authenticated user profile |

### Product APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create a product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product details |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

### Shopping Cart APIs

These endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/cart` | Get user's cart |
| POST | `/cart/add` | Add product to cart |
| PUT | `/cart/update/:productId` | Update product quantity |
| DELETE | `/cart/remove/:productId` | Remove product from cart |
| DELETE | `/cart/clear` | Clear shopping cart |

### Order APIs

These endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/orders/checkout` | Place a new order |
| GET | `/orders/my-orders` | Get user's order history |
| GET | `/orders/:id` | Get a specific order |

## Authentication and Security

The application implements:

- User registration and login.
- Password hashing using bcryptjs.
- JWT token generation and verification.
- Protected routes for authenticated users.
- Authorization through Bearer tokens.
- Environment variables for sensitive configuration.

## Order Processing

The checkout process collects customer shipping information and creates an order using the backend.

The backend:

1. Checks the user's shopping cart.
2. Validates the requested product quantities.
3. Checks available stock.
4. Calculates the order total using database product prices.
5. Creates an order record.
6. Updates product stock.
7. Clears the shopping cart after successful checkout.

MongoDB transactions are used to keep order creation, stock updates, and cart clearing consistent.

## Screenshots

Below are screenshots of the completed E-Commerce application.

### Homepage

![Homepage](./CodeAlpha_Project-1-Ecommerce/screenshots/homepage.png)

### Product Categories

![Product Categories](./CodeAlpha_Project-1-Ecommerce/screenshots/categories.png)

### Featured Products

![Featured Products](./CodeAlpha_Project-1-Ecommerce/screenshots/featured.png)

### Product Details

![Product Details](./CodeAlpha_Project-1-Ecommerce/screenshots/product-details.png)

### Shopping Cart

![Shopping Cart](./CodeAlpha_Project-1-Ecommerce/screenshots/cart.png)

### User Login

![Login Page](./CodeAlpha_Project-1-Ecommerce/screenshots/login.png)

### User Registration

![Registration Page](./CodeAlpha_Project-1-Ecommerce/screenshots/register.png)

### Checkout

![Checkout Page](./CodeAlpha_Project-1-Ecommerce/screenshots/checkout1.png)
![Checkout Page](./CodeAlpha_Project-1-Ecommerce/screenshots/checkout2.png)

### Order History

![Order History](./CodeAlpha_Project-1-Ecommerce/screenshots/my-orders.png)

## Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack applications using the MERN stack.
- Creating RESTful APIs with Express.js.
- Connecting React applications with backend APIs.
- Managing application state using React Context API.
- Implementing JWT authentication.
- Working with MongoDB and Mongoose.
- Handling shopping cart and order management.
- Managing Git branches and GitHub repositories.
- Testing APIs using Postman.

## Internship Information

**Program:** CodeAlpha Full Stack Development Internship

**Project:** Project 1 - E-Commerce Web Application

**Developer:** Abu Hurerah

**GitHub:** https://github.com/hurerahh

## Future Improvements

- Online payment gateway integration.
- Admin dashboard for product and order management.
- Product search and advanced filtering.
- Product reviews and ratings.
- Order status tracking.
- Deployment to a live hosting platform.

## License

This project was developed for educational and internship purposes as part of the CodeAlpha Full Stack Development Internship.
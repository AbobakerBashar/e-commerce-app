# 🛍️ React E-commerce App

A modern **e-commerce frontend application** built with React and JavaScript. The application provides a complete shopping experience, including product browsing, authentication, cart management, checkout, and order-related functionality.

The project uses **React Router** for navigation, **Redux Toolkit** for global state management, **Firebase Authentication** for user authentication, and **PayPal** for checkout and payments.

## 🚀 Features

- 🛍️ Browse and view products
- 🔎 Search and explore products
- 🛒 Add products to cart
- ➕ Update product quantities
- 🗑️ Remove products from cart
- 💰 Checkout with PayPal
- 🔐 User authentication with Firebase
- 📱 Responsive design
- 🔄 Global state management with Redux Toolkit
- 🧭 Client-side routing with React Router
- ⚡ Fast and component-based React architecture
- 🔌 Integration with an external e-commerce backend API

## 🛠️ Technologies

### Frontend

- React
- JavaScript
- React Router
- Redux Toolkit
- CSS / Responsive Design

### Authentication

- Firebase Authentication

### Payments

- PayPal Checkout

📡 API

Product data is provided by the DummyJSON Products API:

DummyJSON Products API

The API is used to retrieve product information such as:

Product names
Prices
Categories
Images
Ratings
Stock information
Product descriptions

### Development

- Vite
- npm

## 📁 Project Structure

```text
ecommerce-frontend/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── features/
│   ├── store/
│   ├── hooks/
│   ├── services/
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
├── .env
├── .gitignore
├── package.json
└── README.md
```

> The exact folder structure may vary depending on the current implementation.

## 🔐 Environment Variables

Create a `.env` file in the project root and add your Firebase configuration:

```env
VITE_API_KEY=your_firebase_api_key
VITE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_PROJECT_ID=your_firebase_project_id
VITE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_APP_ID=your_firebase_app_id
VITE_MESUREMENT_ID=your_firebase_measurement_id
```

### Environment Variable Description

| Variable                   | Description                       |
| -------------------------- | --------------------------------- |
| `VITE_API_KEY`             | Firebase API key                  |
| `VITE_AUTH_DOMAIN`         | Firebase authentication domain    |
| `VITE_PROJECT_ID`          | Firebase project identifier       |
| `VITE_STORAGE_BUCKET`      | Firebase storage bucket           |
| `VITE_MESSAGING_SENDER_ID` | Firebase messaging sender ID      |
| `VITE_APP_ID`              | Firebase application ID           |
| `VITE_MESUREMENT_ID`       | Firebase Analytics measurement ID |

> **Note:** These values should be configured through your deployment platform's environment-variable settings. Never commit your `.env` file if it contains private configuration.

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/AbobakerBashar/e-commerce-app
```

Navigate to the project:

```bash
cd ecommerce-frontend
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
.env
```

Add the required Firebase environment variables.

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## 🏗️ Build for Production

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 🔐 Authentication

Firebase Authentication is used to handle user authentication.

Users can:

- Create an account
- Sign in
- Sign out
- Maintain an authenticated session
- Access authenticated features

## 💳 PayPal Checkout

The application integrates **PayPal Checkout** to provide a secure payment experience.

The checkout flow allows users to:

1. Review their cart
2. Proceed to checkout
3. Complete payment through PayPal
4. Return to the application after payment

## 🔄 State Management

**Redux Toolkit** is used to manage application-wide state, including shopping cart and other shared application data.

This provides a predictable state-management architecture and makes it easier to synchronize data between different components.

## 🧭 Routing

**React Router** handles client-side navigation between pages such as:

- Home
- Products
- Product Details
- Cart
- Checkout
- Authentication
- User Account

## 📡 Backend Integration

This repository contains the **frontend application**.

The frontend communicates with a separate backend through REST API endpoints for functionality such as:

- Product data
- Cart operations
- User-related data
- Orders
- Checkout-related operations

## 📱 Responsive Design

The application is designed to work across different screen sizes, including:

- Desktop
- Tablet
- Mobile

## 🎯 Project Goals

This project was built to demonstrate practical experience developing a complete e-commerce frontend using modern React technologies, including:

- Component-based architecture
- Global state management
- Authentication
- API integration
- Client-side routing
- Payment integration
- Responsive UI development

## 📄 License

This project is for educational and portfolio purposes.

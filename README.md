# 🛒 E-Commerce MERN Application

A full-stack e-commerce web application built with the MERN stack (MongoDB, Express.js, React, Node.js), featuring Context API for state management and Tailwind CSS for styling.

## ✨ Features

### User Features
- 📦 **Product Listing** - Browse all available products with search and category filters
- 🛒 **Shopping Cart** - Add, remove, and update product quantities
- 💳 **Checkout Process** - Simple checkout form with order placement
- 📱 **Responsive Design** - Optimized for desktop and mobile devices
- 🔔 **Toast Notifications** - Real-time feedback for user actions
- 💾 **Persistent Cart** - Cart data saved in localStorage

### Admin Features
- ➕ **Add Products** - Create new products with all details
- ✏️ **Edit Products** - Update existing product information
- 🗑️ **Delete Products** - Remove products from the database
- 📊 **Product Management** - View all products in a tabular format

## 🛠️ Tech Stack

### Frontend
- **React** 18.2.0 - UI library
- **React Router DOM** 6.11.0 - Client-side routing
- **Axios** 1.4.0 - HTTP client
- **Tailwind CSS** 3.3.2 - Utility-first CSS framework
- **React Toastify** 9.1.2 - Toast notifications
- **Context API** - Global state management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** 4.18.2 - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** 7.0.3 - MongoDB object modeling
- **CORS** 2.8.5 - Cross-origin resource sharing
- **Express Validator** 7.0.1 - Request validation
- **dotenv** 16.0.3 - Environment variables

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **MongoDB Atlas** account (or local MongoDB installation)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd project2
```

### 2. Install Dependencies
```bash
# Install root dependencies (concurrently)
npm install

# Install backend and frontend dependencies
npm run install-all
```

### 3. Configure Environment Variables

#### Backend Configuration
Create a `.env` file in the `backend` folder:
```bash
cd backend
cp .env.example .env
```

Edit the `.env` file with your MongoDB connection string:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
NODE_ENV=development
```

**To get your MongoDB URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string and replace `<username>`, `<password>`, and database name

### 4. Seed the Database
```bash
npm run seed
```

This will populate your database with 10 sample products.

### 5. Run the Application

#### Option 1: Run Both Frontend and Backend Concurrently
```bash
npm run dev
```

#### Option 2: Run Separately
```bash
# Terminal 1 - Backend
npm run backend

# Terminal 2 - Frontend
npm run frontend
```

The application will be available at:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## 📁 Project Structure

```
project2/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── Product.js            # Product schema
│   │   └── Order.js              # Order schema
│   ├── routes/
│   │   ├── products.js           # Product API routes
│   │   └── orders.js             # Order API routes
│   ├── .env.example              # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   ├── seed.js                   # Database seeding script
│   └── server.js                 # Express server entry point
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js         # Navigation bar
│   │   │   ├── ProductCard.js    # Product display card
│   │   │   ├── Loading.js        # Loading spinner
│   │   │   └── ErrorMessage.js   # Error display
│   │   ├── context/
│   │   │   └── CartContext.js    # Cart state management
│   │   ├── pages/
│   │   │   ├── Home.js           # Product listing page
│   │   │   ├── Cart.js           # Shopping cart page
│   │   │   ├── Checkout.js       # Checkout form page
│   │   │   ├── OrderSuccess.js   # Order confirmation page
│   │   │   └── Admin.js          # Admin panel
│   │   ├── services/
│   │   │   └── api.js            # API service functions
│   │   ├── App.js                # Main app component
│   │   ├── index.js              # React entry point
│   │   └── index.css             # Global styles
│   ├── .gitignore
│   ├── package.json
│   ├── postcss.config.js         # PostCSS configuration
│   └── tailwind.config.js        # Tailwind CSS configuration
├── package.json                  # Root package.json
└── README.md                     # Project documentation
```

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status (Admin)

## 💡 Usage Guide

### Shopping as a Customer
1. Browse products on the home page
2. Use search and filters to find specific products
3. Click "Add to Cart" on desired products
4. View cart by clicking the cart icon in the navbar
5. Adjust quantities or remove items as needed
6. Click "Proceed to Checkout"
7. Fill in your shipping information
8. Click "Place Order" to complete the purchase

### Managing Products as Admin
1. Navigate to the "Admin" page from the navbar
2. Click "+ Add Product" to create a new product
3. Fill in all required fields (name, price, description, image URL)
4. Click "Add Product" to save
5. To edit, click "Edit" next to any product
6. To delete, click "Delete" next to any product

## 🎨 Customization

### Changing Colors
Edit `frontend/tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',  // Change primary color
      secondary: '#10b981', // Change secondary color
    },
  },
}
```

### Adding New Features
- **Product Categories**: Extend the filter functionality in `Home.js`
- **User Authentication**: Add JWT-based authentication
- **Payment Integration**: Integrate Stripe or PayPal
- **Order Tracking**: Add order status tracking for customers

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify your MongoDB URI is correct
- Check if your IP address is whitelisted in MongoDB Atlas
- Ensure your database user has proper permissions

### Port Already in Use
```bash
# Change the port in backend/.env
PORT=5001

# Or kill the process using the port
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

### CORS Errors
- Ensure the backend is running on port 5000
- Check the proxy setting in `frontend/package.json`

## 📝 Scripts Reference

| Script | Description |
|--------|-------------|
| `npm install` | Install root dependencies |
| `npm run install-all` | Install all dependencies (backend + frontend) |
| `npm run dev` | Run both frontend and backend concurrently |
| `npm run backend` | Run backend server only |
| `npm run frontend` | Run frontend development server only |
| `npm run seed` | Populate database with sample products |

## 🔒 Security Notes

⚠️ **Important for Production:**
- Add authentication and authorization
- Implement rate limiting
- Validate and sanitize all user inputs
- Use HTTPS
- Store sensitive data securely
- Implement proper error handling
- Add admin route protection
- Use environment variables for all secrets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

Your Name - [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- MongoDB Atlas for database hosting
- Unsplash for product images
- Tailwind CSS for styling utilities
- React community for excellent documentation

---

**Built with ❤️ using the MERN Stack**

# BookSwap - Second-Hand Book Selling Platform

A full-stack MERN application that enables students and book lovers to buy and sell second-hand books within their community. Users can list books, browse listings, place orders, and manage their selling activity through an intuitive web interface.

---

## Problem Statement

College students often struggle to find affordable textbooks and end up buying expensive new editions. At the same time, after completing a course, they have no easy way to sell their used books to interested juniors. Existing solutions like Facebook Marketplace or OLX are cluttered, not academic-focused, and lack structured features like condition-based filtering, order tracking, and direct seller communication.

BookSwap solves this by providing a dedicated, clean platform for the academic community to exchange second-hand books efficiently.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB (Mongoose ODM) |
| Authentication | JWT (JSON Web Token) + bcrypt |
| Email | Nodemailer (Gmail SMTP) |
| Icons | Lucide React |

---

## Features

### User Authentication
- Secure registration and login
- Password hashing with bcrypt
- JWT-based session management
- Protected routes and actions

### Book Management
- List books with title, author, price, condition, genre, and description
- Edit or delete your own listings
- Mark books as sold
- Search by title or author
- Filter by genre and condition

### Order System
- Place orders with delivery address
- Order status tracking: Pending → Confirmed → Shipped → Delivered
- Sellers can update order status
- Order confirmation emails to buyers
- Seller notification emails

### User Profiles
- View and update personal details
- Change password
- Track personal information

### UI/UX
- Responsive design for desktop and mobile
- Clean card-based book listings
- Genre badges and condition indicators
- Interactive navbar with page navigation
- Loading states and error handling

---

## Project Structure

```
project/
├── server/
│   ├── config/
│   │   └── db.js                    # Database connection + email service
│   ├── middleware/
│   │   └── auth.js                  # JWT authentication middleware
│   ├── models/
│   │   ├── User.js                  # User schema
│   │   ├── Book.js                  # Book schema
│   │   └── Order.js                 # Order schema
│   ├── routes/
│   │   ├── auth.js                  # Register & login routes
│   │   ├── books.js                 # Book CRUD routes
│   │   ├── orders.js                # Order placement & tracking
│   │   └── users.js                 # Profile management
│   ├── .env                         # Environment variables
│   ├── .env.example                 # Environment template
│   ├── package.json
│   └── server.js                    # Express app entry point
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Navigation bar
│   │   │   └── BookCard.jsx         # Reusable book listing card
│   │   ├── pages/
│   │   │   ├── Home.jsx             # Browse & search books
│   │   │   ├── Login.jsx            # User login
│   │   │   ├── Register.jsx         # User registration
│   │   │   ├── AddBook.jsx          # List a new book
│   │   │   ├── MyListings.jsx       # Manage seller's listings
│   │   │   ├── MyOrders.jsx         # Buyer's order history
│   │   │   ├── SellerOrders.jsx     # Seller's incoming orders
│   │   │   ├── Cart.jsx             # Checkout / place order
│   │   │   └── Profile.jsx          # User profile settings
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Authentication state provider
│   │   ├── utils/
│   │   │   └── api.js               # Axios instance with interceptors
│   │   ├── App.jsx                  # Main app with routing
│   │   ├── main.jsx                 # React entry point
│   │   └── index.css                # Tailwind directives
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── README.md
└── .gitignore
```

---

## Database Schema

### User
```
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  phone: String (optional),
  address: String (optional),
  isAdmin: Boolean (default: false)
}
```

### Book
```
{
  title: String (required),
  author: String (required),
  price: Number (required),
  condition: Enum ['Like New', 'Good', 'Fair'] (required),
  description: String (required),
  imageUrl: String (default: placeholder),
  genre: String (required),
  sellerId: ObjectId (ref: User),
  sellerName: String (required),
  isSold: Boolean (default: false)
}
```

### Order
```
{
  buyerId: ObjectId (ref: User),
  buyerName: String,
  buyerEmail: String,
  bookId: ObjectId (ref: Book),
  sellerId: ObjectId (ref: User),
  sellerName: String,
  sellerEmail: String,
  bookTitle: String,
  bookAuthor: String,
  price: Number,
  status: Enum ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
  deliveryAddress: String
}
```

---

## Installation

### Prerequisites
- Node.js v18 or higher
- MongoDB (local installation or MongoDB Atlas account)
- Gmail account (for email notifications)

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd project
```

### Step 2: Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
```

Start the backend server:

```bash
npm run dev
```

Server runs on `http://localhost:5000`

### Step 3: Frontend Setup

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Backend server port (default: 5000) |
| `MONGODB_URI` | MongoDB connection string (local or Atlas) |
| `JWT_SECRET` | Secret key for signing JWT tokens |
| `EMAIL_USER` | Gmail address for sending notifications |
| `EMAIL_PASS` | Gmail App Password (not regular password) |

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |

### Books
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books (search, filter by genre/condition) |
| GET | `/api/books/my-listings` | Get current user's listings |
| GET | `/api/books/:id` | Get single book details |
| POST | `/api/books` | Create new listing (authenticated) |
| PUT | `/api/books/:id` | Update own listing |
| DELETE | `/api/books/:id` | Delete own listing |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Place new order (authenticated) |
| GET | `/api/orders/my-orders` | Get buyer's order history |
| GET | `/api/orders/seller-orders` | Get seller's incoming orders |
| PUT | `/api/orders/:id` | Update order status (seller only) |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get current user profile |
| PUT | `/api/users/profile` | Update user profile |

---

## Application Flow

```
1. User registers / logs in
         ↓
2. Browses books on homepage (search + filters)
         ↓
3. Clicks "Order Now" on a book card
         ↓
4. Enters delivery address and confirms order
         ↓
5. System marks book as sold
         ↓
6. Confirmation email sent to buyer
         ↓
7. Seller sees order in "Sales" dashboard
         ↓
8. Seller updates status: Confirmed → Shipped → Delivered
```

---

## Testing

### Manual Test Cases

| Scenario | Steps | Expected Result |
|----------|-------|-----------------|
| User Registration | Fill name, email, password → Register | Account created, redirected to home |
| User Login | Enter valid credentials → Login | Logged in, navbar shows user name |
| List a Book | Click "Sell Book" → Fill form → Submit | Book appears in "My Listings" |
| Search Books | Type title/author in search bar | Matching books displayed |
| Place Order | Click "Order Now" → Enter address → Submit | Order created, email sent, book marked sold |
| Update Order Status | Seller clicks "Sales" → Update status | Status changes for both buyer and seller |
| Edit Listing | Click "Edit" on own listing → Change price → Save | Updated in database |
| Delete Listing | Click "Delete" → Confirm | Listing removed from database |

---

## Deployment

### Frontend (Vercel / Netlify)
```bash
cd client
npm run build
```
Deploy the `dist/` folder to Vercel or Netlify.

### Backend (Render / Railway)
```bash
cd server
npm install
npm start
```
Set environment variables in the hosting platform dashboard.

### Database (MongoDB Atlas)
1. Create a free cluster at mongodb.com/atlas
2. Whitelist `0.0.0.0/0` for public access
3. Copy connection string to backend `.env`

---

## Future Enhancements

- Image upload with Cloudinary or AWS S3
- Real-time chat between buyer and seller
- Wishlist / saved books
- Rating and review system
- Admin dashboard for moderation
- Payment gateway integration (Razorpay / Stripe)
- Mobile app version (React Native)
- Book recommendation engine

---

## Author

Built as a final year college project.

---

## License

MIT

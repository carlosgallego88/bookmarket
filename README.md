# BookMarket

BookMarket is my individual full-stack web development project. I developed it as a second-hand book marketplace where sellers can publish books and buyers can search for products, save favorites, add books to a shopping cart and place orders.

With this project, I wanted to apply the concepts I learned during the course using React, Node.js, Express and SQLite while keeping the frontend, backend and database clearly separated.

---

## 1. Technologies

### Frontend

For the frontend, I used:

- React
- Vite
- React Router
- Axios
- React Context
- CSS

### Backend

For the backend, I used:

- Node.js
- Express
- better-sqlite3
- bcryptjs
- jsonwebtoken
- dotenv
- cors

### Database

I used SQLite with SQL queries written directly with `better-sqlite3`.

I enabled foreign key support and used parameterized queries to avoid concatenating user input directly into SQL statements.

---

## 2. Main Features

### Authentication

I implemented:

- User registration
- User login
- JWT authentication
- Password hashing with bcrypt
- Buyer and seller roles
- Protected frontend routes
- Protected backend routes
- Role-based authorization

### User Profile

I allow authenticated users to:

- View their profile
- Change their name
- Change their email

### Product Management

I allow sellers to:

- Create products
- Edit their own products
- Delete their own products
- View all their published products

For each product, I store:

- Name
- Description
- Price
- Stock
- Category
- Image URL
- Seller information

I verify in the backend that a seller can only modify products that belong to their own account.

### Product Catalogue

In the public catalogue, I implemented:

- Product listing
- Text search
- Category filtering
- Sorting by newest
- Sorting by oldest
- Sorting by lowest price
- Sorting by highest price
- Pagination
- Product detail pages

### Shopping Cart

I allow buyers to:

- Add books to the cart
- Change quantities
- Remove products
- See the total price

I persist the shopping cart in the browser so that it remains available after refreshing the page.

### Checkout

During checkout, I ask the buyer to enter a delivery address.

From the frontend, I only send the product IDs and quantities to the server.

In the backend, I calculate and verify the real prices and stock again before creating the order. I do not trust a total calculated by the frontend.

I execute the complete checkout process inside a SQLite transaction. If part of the operation fails, I avoid creating an incomplete order.

After a successful purchase, I:

- Store the order
- Store its order items
- Update product stock
- Clear the shopping cart

### Orders

I allow buyers to view:

- Their previous orders
- Products purchased
- Quantities
- Total price
- Delivery address
- Order status

I allow sellers to view orders containing their own products, including:

- Buyer information
- Products sold
- Quantities
- Their part of the order total
- Current order status

---

## 3. Advanced Features

I implemented three advanced functionalities.

### Favorites / Wishlist

I allow a buyer to:

- Add a book to favorites
- Remove a book from favorites
- View all favorite books
- See whether a product is already in favorites

### Reviews and Ratings

I allow buyers to:

- Rate a product from 1 to 5
- Write a comment
- Edit their own review
- Delete their own review

For each product, I also display:

- All reviews
- Number of reviews
- Average rating

I restrict each buyer to one review per product.

### Order Status

I allow a seller to update an order between:

- Pending
- Shipped
- Delivered

I allow the buyer to see the updated status from their order history.

Before allowing a status change, I verify in the backend that the seller has products inside that order.

---

## 4. Project Structure

I organized my project using the following structure:

```text
bookmarket/
│
├── README.md
├── .gitignore
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
└── server/
    ├── src/
    │   ├── controllers/
    │   ├── db/
    │   │   ├── database.js
    │   │   ├── schema.js
    │   │   └── seed.js
    │   ├── middleware/
    │   ├── repositories/
    │   ├── routes/
    │   ├── app.js
    │   └── server.js
    │
    ├── .env.example
    └── package.json
```

---

## 5. Installation

I run the project using Node.js and npm.

First, I clone or download the repository.

Then I install the backend dependencies:

```bash
cd server
npm install
```

After that, I create the SQLite database schema:

```bash
npm run db:create
```

Then I populate the database with my initial test data:

```bash
npm run db:seed
```

Finally, I install the frontend dependencies:

```bash
cd ../client
npm install
```

---

## 6. Environment Variables

Inside the `server` directory, I create a `.env` file based on `.env.example`.

I use the following structure:

```env
PORT=3001
JWT_SECRET=your_secure_secret_key_here
```

I replace `JWT_SECRET` with a private secret value.

I do not include my real `.env` file in the repository.

---

## 7. Running the Project

I use two terminals because the frontend and backend run separately.

### Terminal 1 - Backend

From the `server` directory, I run:

```bash
npm run dev
```

By default, I run my API at:

```text
http://localhost:3001
```

### Terminal 2 - Frontend

From the `client` directory, I run:

```bash
npm run dev
```

Vite normally starts my frontend at:

```text
http://localhost:5173
```

I then open this address in the browser.

---

## 8. Test Accounts

In my seed file, I created two accounts to make testing easier.

### Seller

```text
Email: seller@bookmarket.com
Password: seller123
Role: seller
```

### Buyer

```text
Email: buyer@bookmarket.com
Password: buyer123
Role: buyer
```

---

## 9. Database Model

I designed my database using the following main entities:

- users
- categories
- products
- orders
- order_items
- favorites
- reviews

### Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ PRODUCTS : sells
    USERS ||--o{ ORDERS : places
    USERS ||--o{ FAVORITES : creates
    USERS ||--o{ REVIEWS : writes

    CATEGORIES ||--o{ PRODUCTS : contains

    PRODUCTS ||--o{ ORDER_ITEMS : appears_in
    PRODUCTS ||--o{ FAVORITES : saved_as
    PRODUCTS ||--o{ REVIEWS : receives

    ORDERS ||--|{ ORDER_ITEMS : contains

    USERS {
        integer id PK
        text name
        text email UK
        text password
        text role
        datetime created_at
    }

    CATEGORIES {
        integer id PK
        text name UK
    }

    PRODUCTS {
        integer id PK
        integer seller_id FK
        integer category_id FK
        text name
        text description
        real price
        integer stock
        text image
        datetime created_at
    }

    ORDERS {
        integer id PK
        integer buyer_id FK
        text address
        real total
        text status
        datetime created_at
    }

    ORDER_ITEMS {
        integer id PK
        integer order_id FK
        integer product_id FK
        integer quantity
        real price
    }

    FAVORITES {
        integer id PK
        integer user_id FK
        integer product_id FK
    }

    REVIEWS {
        integer id PK
        integer user_id FK
        integer product_id FK
        integer rating
        text comment
        datetime created_at
    }
```

---

## 10. API

I use the following base URL for my API:

```text
http://localhost:3001/api
```

### Authentication

#### Register

```http
POST /api/auth/register
```

I use this endpoint to create a buyer or seller account.

#### Login

```http
POST /api/auth/login
```

I use this endpoint to authenticate a user and obtain a JWT.

---

## 11. Users

### Get Profile

```http
GET /api/users/profile
```

I require authentication for this endpoint.

### Update Profile

```http
PUT /api/users/profile
```

I require authentication for this endpoint.

---

## 12. Categories

### List Categories

```http
GET /api/categories
```

### Get Category

```http
GET /api/categories/:id
```

---

## 13. Products

### List Products

```http
GET /api/products
```

I support these optional query parameters:

```text
search
category
sort
page
limit
```

Examples:

```text
/api/products?search=code
/api/products?category=2
/api/products?sort=price_asc
/api/products?page=2&limit=6
```

I support these sorting options:

```text
newest
oldest
price_asc
price_desc
```

### Product Details

```http
GET /api/products/:id
```

### Seller Products

```http
GET /api/products/mine
```

I require seller authentication.

### Create Product

```http
POST /api/products
```

I require seller authentication.

### Update Product

```http
PUT /api/products/:id
```

I require seller authentication and verify product ownership in the backend.

### Delete Product

```http
DELETE /api/products/:id
```

I require seller authentication and verify product ownership in the backend.

---

## 14. Orders

### Create Order

```http
POST /api/orders
```

I require buyer authentication.

Example request:

```json
{
  "address": "123 Main Street, Coimbra",
  "items": [
    {
      "product_id": 1,
      "quantity": 1
    }
  ]
}
```

Before creating the order, I obtain the real product price and stock from SQLite.

### Buyer Order History

```http
GET /api/orders/mine
```

I require buyer authentication.

### Seller Orders

```http
GET /api/orders/seller
```

I require seller authentication.

### Update Order Status

```http
PATCH /api/orders/seller/:orderId/status
```

I require seller authentication.

Example:

```json
{
  "status": "shipped"
}
```

I allow these values:

```text
pending
shipped
delivered
```

---

## 15. Favorites

I require buyer authentication for all favorite endpoints.

### List Favorites

```http
GET /api/favorites
```

### Check Favorite

```http
GET /api/favorites/check/:productId
```

### Add Favorite

```http
POST /api/favorites/:productId
```

### Remove Favorite

```http
DELETE /api/favorites/:productId
```

---

## 16. Reviews

### Product Reviews

```http
GET /api/reviews/product/:productId
```

I keep this endpoint public.

I return the reviews, average rating and number of reviews.

### Get My Review

```http
GET /api/reviews/mine/:productId
```

I require buyer authentication.

### Create Review

```http
POST /api/reviews/product/:productId
```

I require buyer authentication.

Example:

```json
{
  "rating": 5,
  "comment": "Very good book and in excellent condition."
}
```

### Update Review

```http
PUT /api/reviews/product/:productId
```

I require buyer authentication.

### Delete Review

```http
DELETE /api/reviews/product/:productId
```

I require buyer authentication.

---

## 17. HTTP Status Codes

Depending on the result of each request, I use standard HTTP status codes.

The main codes I use are:

```text
200 - Successful request
201 - Resource created
400 - Invalid request
401 - Authentication required or invalid token
403 - User does not have permission
404 - Resource not found
409 - Resource conflict
500 - Internal server error
```

I return API errors using JSON.

Example:

```json
{
  "error": "Product not found"
}
```

---

## 18. Security Decisions

I applied several security measures in my project.

### Passwords

I never store passwords in plain text.

I hash passwords with `bcryptjs` before storing them in SQLite.

### Authentication

I use JSON Web Tokens to identify authenticated users.

For protected requests, I send:

```text
Authorization: Bearer TOKEN
```

### Authorization

I check user roles in the backend.

I also check resource ownership. For example, I do not allow a seller to edit or delete another seller's product.

### SQL

I use parameterized SQL queries with `better-sqlite3`.

I do not concatenate user input directly into SQL queries.

### Checkout Security

I do not trust prices or totals sent by the frontend.

During checkout, I retrieve the products again from my database, verify their available stock and calculate the final total on the server.

### Environment Variables

I store private configuration such as `JWT_SECRET` inside `.env`.

I ignore my `.env` file with Git.

---

## 19. Technical Decisions

### React Context

I used React Context for authentication and shopping cart state because I needed these values in different pages and components.

### Centralized API Services

I placed my API requests inside the `services` directory instead of making Axios requests directly from every component.

This makes the frontend easier for me to understand and maintain.

### Layered Backend

I separated my backend into:

```text
Routes
Controllers
Repositories
Middleware
Database
```

I use routes to define endpoints, controllers to process requests and responses, and repositories for SQL and database operations.

### SQLite

I selected SQLite because I did not need an external database server and because it allowed me to work directly with relational SQL.

I enabled foreign key support using:

```text
foreign_keys = ON
```

### Transactions

I use a database transaction during checkout because creating an order requires several related operations.

Inside the transaction, I create the order, insert its items and update product stock as one consistent operation.

### Shopping Cart

I store the shopping cart locally in the browser so that it remains available when the page is refreshed.

Even though the cart is stored in the browser, I still validate all important information again on the server during checkout.

---

## 20. Seed Data

I created a seed script so that I can test the application easily.

In my initial database, I include:

- A seller account
- A buyer account
- Book categories
- Several products
- A favorite
- A sample review

I can create a fresh development database using the schema and seed scripts.

---

## 21. Responsive Design

I designed my interface to work on desktop and smaller screens.

I used CSS media queries to adapt:

- Navigation
- Product grids
- Product details
- Forms
- Shopping cart
- Checkout
- Order lists
- Reviews
- Favorites

---

## 22. Error and Loading States

I implemented visual states for:

- Loading data
- API errors
- Empty product results
- Empty cart
- Empty favorites
- Empty order history
- Empty reviews

I added these states so that the interface remains clear while requests are being processed or when there is no information to display.

---

## 23. Possible Future Improvements

If I continued developing BookMarket, I would consider adding:

- Real image upload instead of image URLs
- Payment integration
- Email notifications
- Buyer-seller messaging
- More advanced accessibility improvements
- Automated backend and frontend tests
- Deployment
- More detailed seller statistics

---

## 24. Conclusion

With BookMarket, I built a complete full-stack marketplace using React, Express and SQLite.

During the development of the project, I worked with frontend routing and state, REST APIs, relational databases, authentication, authorization, transactions and client-server communication.

I also organized the project into different layers so that I can understand, maintain and explain the different parts of my application.
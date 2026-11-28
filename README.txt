NEXASTORE - COMPLETE NESTJS REQUEST FLOW
==========================================

NORMAL NEST FILES
-----------------
- src/main.ts
- src/app.module.ts

PROJECT STRUCTURE
-----------------
NexaStore-NestJS-Full-Request-Flow/
  frontend/
    index.html
    cart.html
    edit-cart.html
    login.html
    signup.html
    checkout.html
    js/app.js

  backend/
    package.json
    nest-cli.json
    tsconfig.json
    src/
      main.ts
      app.module.ts
      products/
      users/
      cart/
      reviews/
      orders/

RUN BACKEND
-----------
1. Open terminal in the backend folder.
2. Run:
   npm install
3. Run:
   npm run start:dev

Expected:
NexaStore NestJS API running on http://localhost:3000

RUN FRONTEND
------------
Open the frontend folder in VS Code and run index.html with Live Server.

REQUEST FLOW
------------
Example: Add to Cart

Add to Cart button
  -> frontend JavaScript fetch()
  -> POST /cart
  -> CartController
  -> CartService
  -> JSON response
  -> frontend receives response

ENDPOINTS
---------
GET     /products
GET     /products/:id
POST    /products
PUT     /products/:id
DELETE  /products/:id

POST    /signup
POST    /login
GET     /users

GET     /cart
POST    /cart
PUT     /cart/:id
DELETE  /cart/:id

GET     /reviews
POST    /reviews
DELETE  /reviews/:id

POST    /checkout
GET     /orders

IMPORTANT
---------
The backend uses arrays inside services. Restarting NestJS resets users, cart, newly added reviews and orders.



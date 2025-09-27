<user_request>🛒 ShopLens – AI-Driven E-commerce Product Finder
🔑 Problem Statement

Shoppers often struggle to find the right product quickly, especially when dealing with large catalogs. ShopLens solves this with AI-powered search, real-time communication, and analytics, giving buyers, sellers, and admins a smarter e-commerce experience.

🎯 Core Features
Frontend (SDE-1 FE / SDE-2 FE Skills)

Authentication → Firebase (email/Google login).

Role-Based Dashboards

Shopper → browse/search products, chat with sellers, place orders.

Seller → manage inventory, respond to chats, view sales analytics.

Admin → approve sellers, monitor activity, manage platform settings.

Product Search

Elasticsearch integration → keyword search, filters (price, category).

(Optional) AI embeddings for semantic search ("red running shoes under ₹2000").

Real-Time Buyer–Seller Chat (WebSockets).

Analytics Dashboard (MUI)

For Sellers → sales trends, top products.

For Admin → overall traffic, conversion rate.

Performance → Lighthouse-optimized, lazy loading, code splitting.

Testing → Cypress e2e tests for login, product search, checkout.

Backend (SDE-1 BE Skills)

APIs → NestJS + TypeScript for auth, products, orders, chat, analytics.

Database (PostgreSQL)

Users, roles, products, orders, chat logs.

Redis Queues

Order confirmations, inventory updates, async notifications.

Elasticsearch

Full-text + semantic product search.

Real-time Features

WebSockets → buyer–seller chat, live order updates.

Scalability

Microservice-ready architecture (products, chat, orders).

Event-driven design (SQS/Redis PubSub).

CI/CD → GitHub Actions for build, test, deploy.

📂 Project Structure
shoplens/
│
├── frontend/                        # React + TS + MUI app
│   ├── src/
│   │   ├── components/              # Navbar, ProductCard, ChatBox
│   │   ├── pages/                   # Home, Dashboard, ProductSearch
│   │   ├── state/                   # Zotai + React Query
│   │   ├── hooks/                   # Custom hooks
│   │   └── tests/                   # Cypress tests
│   └── package.json
│
├── backend/                         # NestJS API + services
│   ├── src/
│   │   ├── auth/                    # Firebase/JWT + RBAC
│   │   ├── products/                # CRUD + search integration
│   │   ├── orders/                  # Cart, payments, status updates
│   │   ├── chat/                    # WebSockets buyer-seller
│   │   ├── analytics/               # Seller/Admin analytics
│   │   ├── queues/                  # Redis job workers
│   │   └── main.ts
│   └── package.json
│
├── docker-compose.yml               # Postgres + Redis + Elasticsearch
└── README.md

🛠 Tech Stack

Frontend: React.js, TypeScript, MUI, Zotai, React Query, Cypress, Firebase Auth

Backend: NestJS, PostgreSQL, Redis, Elasticsearch, WebSockets

Infra: Docker (local), GitHub Actions CI/CD

Deployment:

Frontend → Vercel / Netlify

Backend → Render / Railway / Heroku

📊 Example User Flows

Shopper Search Flow

Shopper logs in → searches "red shoes under ₹2000" → Elasticsearch + filters → adds to cart → order confirmed via Redis queue.

Seller Management Flow

Seller logs in → uploads product → manages inventory → chats with interested buyers in real-time → views sales analytics.

Admin Oversight Flow

Admin logs in → approves seller accounts → tracks top-selling categories → monitors buyer–seller chat logs for compliance.</user_request>

<todo_list>
1. Create ShopLens homepage with hero section, product search bar, featured products grid, and role-based authentication buttons
2. Build product search page with AI-powered search functionality, filters, product cards, and add-to-cart capabilities
3. Create role-based dashboard components for Shopper (orders, chat), Seller (inventory, analytics), and Admin (user management, platform stats)
4. Implement real-time chat system between buyers and sellers with WebSocket connections
5. Add authentication system with Firebase integration and role-based access control throughout the app
</todo_list>
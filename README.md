# Digital Marketing SaaS Platform

A full-stack SaaS platform for managing digital marketing organizations,
clients, campaigns, social media accounts, social posts, approvals,
subscriptions, analytics, and payments.

---

# 🚀 Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- Role-Based Access Control
- Protected Routes
- Logout

---

# 👥 User Roles

## Super Admin

- View all organizations
- View all users
- View all subscriptions
- View platform analytics
- Manage platform subscriptions

## Organization Admin

- View organization dashboard
- Manage clients
- Create clients
- Assign campaigns
- Invite clients
- Manage social accounts
- Connect LinkedIn

## Marketing Manager

- Create campaigns
- Manage campaigns
- Send campaigns for approval
- Create social posts
- Upload post images
- Schedule posts
- Publish posts
- Check post status
- Cancel posts
- Manage social accounts
- Connect LinkedIn

## Client

- View assigned campaigns
- View approval requests
- Approve or reject campaigns

---

# 🛠 Technology Stack

## Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- Alembic
- MySQL
- JWT Authentication
- Stripe
- OAuth
- SMTP Email

## Frontend

- React
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- JWT Decode

---

# 📁 Project Structure

```text
digital-marketing-saas/
│
├── backend/
│   ├── app/
│   │   ├── database/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── config.py
│   │   └── main.py
│   │
│   ├── alembic/
│   ├── .env
│   ├── .env.example
│   ├── requirements.txt
│   └── alembic.ini
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── App.jsx
│   │
│   ├── .env
│   ├── .env.example
│   └── package.json
│
└── README.md

⚙️ Backend Setup
Step 1: Clone the project
git clone <your-repository-url>
cd digital-marketing-saas
Step 2: Open backend
cd backend
Step 3: Create virtual environment
python -m venv venv
Windows
venv\Scripts\activate
Linux / Mac
source venv/bin/activate
Step 4: Install dependencies
pip install -r requirements.txt
Step 5: Create environment file
copy .env.example .env

For Linux or Mac:

cp .env.example .env

Update database and API credentials inside .env.

Step 6: Run Alembic migrations
alembic revision --autogenerate -m "initial migration"
alembic upgrade head
Step 7: Start backend
uvicorn app.main:app --reload

Backend will run on:

http://localhost:8000

Swagger documentation:

http://localhost:8000/docs
💻 Frontend Setup
Step 1

Open a new terminal.

cd frontend
Step 2

Install packages:

npm install
Step 3

Create environment file:

copy .env.example .env

For Linux or Mac:

cp .env.example .env
Step 4

Start frontend:

npm run dev

Frontend will run on:

http://localhost:5173
🗄 Database Schema
Organizations
Organization
------------
id
name
email
created_at
Users
User
------------
id
full_name
email
password
role
organization_id
is_active
created_at

Roles:

super_admin
organization_admin
marketing_manager
client
Clients
Client
------------
id
name
email
organization_id
created_at
Campaigns
Campaign
------------
id
client_id
organization_id
name
description
budget
start_date
end_date
status
created_by
created_at
Campaign Approvals
CampaignApproval
------------
id
campaign_id
client_id
status
approved_at
rejected_at
created_at

Approval status:

pending
approved
rejected
Social Accounts
SocialAccount
------------
id
organization_id
platform
account_name
access_token
refresh_token
token_expires_at
created_at
Social Posts
SocialPost
------------
id
campaign_id
social_account_id
content
media_url
scheduled_at
status
published_at
created_at

Post status:

draft
scheduled
published
cancelled
failed
Subscriptions
Subscription
------------
id
organization_id
stripe_subscription_id
plan
status
current_period_end
created_at

Plans:

Starter
Professional
Enterprise
🔗 Database Relationships
Organization
    |
    |--- Users
    |
    |--- Clients
    |
    |--- Campaigns
    |
    |--- Social Accounts
    |
    |--- Subscriptions




Client
    |
    |--- Campaigns




Campaign
    |
    |--- Campaign Approvals
    |
    |--- Social Posts




Social Account
    |
    |--- Social Posts
📚 API Documentation
Authentication
Register
POST /auth/register
Login
POST /auth/login
Get Current User
GET /auth/me
Super Admin APIs
Get Organizations
GET /admin/organizations
Get Users
GET /admin/users
Get Subscriptions
GET /admin/subscriptions
Platform Analytics
GET /admin/analytics
Organization APIs
Dashboard
GET /dashboard/
Client APIs
Create Client
POST /clients/
Get Clients
GET /clients/
Assign Campaign
POST /clients/{client_id}/assign-campaign
Invite Client
POST /clients/{client_id}/invite
Campaign APIs
Create Campaign
POST /campaigns/
Get Campaigns
GET /campaigns/
Send Campaign For Approval
POST /approvals/{campaign_id}
Social Account APIs
Get Social Accounts
GET /social-accounts/
Connect LinkedIn
GET /social-accounts/linkedin/connect
LinkedIn Callback
GET /social-accounts/linkedin/callback
Disconnect Account
DELETE /social-accounts/{account_id}
Social Post APIs
Create Post
POST /social-posts/
Upload Media
POST /social-posts/{post_id}/media
Schedule Post
POST /social-posts/{post_id}/schedule
Publish Post
POST /social-posts/{post_id}/publish
Get Post Status
GET /social-posts/{post_id}/status
Cancel Post
DELETE /social-posts/{post_id}
Subscription APIs
Get Current Subscription
GET /subscriptions/
Create Checkout Session
POST /subscriptions/checkout

Example request:

{
  "organization_id": 1,
  "plan": "Professional"
}
Stripe Webhook
POST /subscriptions/webhook
🏗 Architecture

The application follows a layered architecture.

Frontend
   |
   | Axios HTTP Requests
   v
FastAPI Routes
   |
   v
Services
   |
   v
SQLAlchemy Models
   |
   v
MySQL Database

External integrations:

React Frontend
       |
       v
FastAPI Backend
       |
       |---- MySQL
       |
       |---- Stripe
       |
       |---- LinkedIn API
       |
       |---- SMTP Email
       |
       └---- File Storage
💳 Stripe Configuration
Step 1

Create a Stripe account.

Step 2

Create three products:

Starter
Professional
Enterprise
Step 3

Create recurring prices.

Example:

Starter Price ID


price_xxxxx
Professional Price ID


price_xxxxx
Enterprise Price ID


price_xxxxx
Step 4

Add the keys to .env.

STRIPE_SECRET_KEY=sk_test_xxxxx


STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx


STRIPE_WEBHOOK_SECRET=whsec_xxxxx
Step 5

Configure webhook events.

Recommended events:

checkout.session.completed
customer.subscription.updated
customer.subscription.deleted
invoice.payment_succeeded
invoice.payment_failed
🔵 LinkedIn API Configuration
Step 1

Create a LinkedIn Developer Application.

Step 2

Get:

Client ID
Client Secret
Step 3

Configure redirect URL:

http://localhost:8000/social-accounts/linkedin/callback
Step 4

Add credentials:

LINKEDIN_CLIENT_ID=your_client_id


LINKEDIN_CLIENT_SECRET=your_client_secret


LINKEDIN_REDIRECT_URI=http://localhost:8000/social-accounts/linkedin/callback

OAuth flow:

User
  |
  v
Connect LinkedIn
  |
  v
LinkedIn Authorization
  |
  v
Callback
  |
  v
FastAPI Backend
  |
  v
Save Social Account
📧 Email Configuration

SMTP variables:

SMTP_HOST=smtp.gmail.com


SMTP_PORT=587


SMTP_USERNAME=your_email@gmail.com


SMTP_PASSWORD=your_app_password


SMTP_FROM_EMAIL=your_email@gmail.com

Emails can be sent for:

Client invitation
Campaign approval request
Campaign approved
Campaign rejected
Social post scheduled
Subscription successful
Payment successful
🚀 Deployment
Backend

Recommended platforms:

Render
Railway
AWS
DigitalOcean

Required environment variables:

DATABASE_URL
SECRET_KEY
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
LINKEDIN_CLIENT_ID
LINKEDIN_CLIENT_SECRET
SMTP credentials
Frontend

Recommended platforms:

Vercel
Netlify

Build command:

npm run build

Frontend environment:

VITE_API_URL=https://your-backend-url.com
Production Checklist
[ ] Environment variables configured
[ ] Database migrated
[ ] JWT secret changed
[ ] Stripe webhook configured
[ ] Stripe production keys added
[ ] LinkedIn redirect URI updated
[ ] SMTP configured
[ ] Frontend API URL updated
[ ] CORS configured
[ ] HTTPS enabled
🧪 Testing

Backend:

pytest

Frontend:

npm run build
🔐 Security

The application includes:

Password hashing
JWT authentication
Protected API routes
Role-based authorization
Organization data isolation
Stripe webhook verification
Environment variable configuration
Secure OAuth credentials handling
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine

# Import Models
import app.models

from app.routes import (
    admin,
    analytics,
    approvals,
    auth,
    campaigns,
    clients,
    dashboard,
    organizations,
    social_accounts,
    social_posts,
    subscriptions,
    users
)

# Create Database Tables
Base.metadata.create_all(bind=engine)


# FastAPI App

app = FastAPI(
    title="Marketing Campaign Management SaaS"
)


# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include Routers

app.include_router(auth.router)
app.include_router(admin.router)
app.include_router(organizations.router)
app.include_router(users.router)
app.include_router(clients.router)
app.include_router(campaigns.router)
app.include_router(approvals.router)
app.include_router(social_accounts.router)
app.include_router(social_posts.router)
app.include_router(subscriptions.router)
app.include_router(analytics.router)
app.include_router(dashboard.router)


@app.get("/")
def root():
    return {
        "message": "Marketing Campaign Management SaaS API"
    }
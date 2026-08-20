import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";


import ProtectedRoute from "../components/ProtectedRoute";


// ==================================================
// AUTH
// ==================================================

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";


// ==================================================
// SUPER ADMIN
// ==================================================

import Analytics from "../pages/super-admin/Analytics";
import Organizations from "../pages/super-admin/Organizations";
import Subscriptions from "../pages/super-admin/Subscriptions";
import Users from "../pages/super-admin/Users";


// ==================================================
// CLIENT
// ==================================================

import ApprovalDetails from "../pages/client/ApprovalDetails";
import Approvals from "../pages/client/Approvals";
import AssignCampaigns from "../pages/client/AssignCampaigns";
import ClientCampaigns from "../pages/client/ClientCampaigns";
import CreateClient from "../pages/client/CreateClient";
import InviteClient from "../pages/client/InviteClient";


// ==================================================
// MARKETING MANAGER
// ==================================================

import Campaigns from "../pages/marketing-manager/Campaigns";
import CreateCampaign from "../pages/marketing-manager/CreateCampaign";
import CreatePost from "../pages/marketing-manager/CreatePost";
import SendApproval from "../pages/marketing-manager/SendApproval";
import SocialAccounts from "../pages/marketing-manager/SocialAccounts";
import SocialPosts from "../pages/marketing-manager/SocialPosts";
import ConnectLinkedIn from "../pages/marketing-manager/ConnectLinkedIn";


// ==================================================
// ORGANIZATION ADMIN
// ==================================================

import Dashboard from "../pages/organization-admin/Dashboard";


// ==================================================
// SUBSCRIPTION
// SUPER ADMIN ONLY
// ==================================================

import Subscription from "../pages/organization-admin/Subscription";
import SubscriptionSuccess from "../pages/organization-admin/SubscriptionSuccess";


// ==================================================
// APP ROUTES
// ==================================================

function AppRoutes() {

  return (

    <Routes>


      {/* ================================================
          ROOT
      ================================================= */}

      <Route
        path="/"
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />


      {/* ================================================
          AUTH
      ================================================= */}

      <Route
        path="/login"
        element={
          <Login />
        }
      />


      <Route
        path="/register"
        element={
          <Register />
        }
      />


      {/* ================================================
          SUPER ADMIN
      ================================================= */}

      <Route
        path="/admin/organizations"
        element={
          <ProtectedRoute
            allowedRoles={[
              "super_admin"
            ]}
          >
            <Organizations />
          </ProtectedRoute>
        }
      />


      <Route
        path="/admin/users"
        element={
          <ProtectedRoute
            allowedRoles={[
              "super_admin"
            ]}
          >
            <Users />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          ALL SUBSCRIPTIONS
      ================================================= */}

      <Route
        path="/admin/subscriptions"
        element={
          <ProtectedRoute
            allowedRoles={[
              "super_admin"
            ]}
          >
            <Subscriptions />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          SUBSCRIPTION CHECKOUT
          SUPER ADMIN ONLY
      ================================================= */}

      <Route
        path="/admin/subscription"
        element={
          <ProtectedRoute
            allowedRoles={[
              "super_admin"
            ]}
          >
            <Subscription />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          SUBSCRIPTION SUCCESS
          SUPER ADMIN ONLY
      ================================================= */}

      <Route
        path="/admin/subscription-success"
        element={
          <ProtectedRoute
            allowedRoles={[
              "super_admin"
            ]}
          >
            <SubscriptionSuccess />
          </ProtectedRoute>
        }
      />


      <Route
        path="/admin/analytics"
        element={
          <ProtectedRoute
            allowedRoles={[
              "super_admin"
            ]}
          >
            <Analytics />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          ORGANIZATION ADMIN
      ================================================= */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={[
              "organization_admin"
            ]}
          >
            <Dashboard />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          CLIENTS
          ORGANIZATION ADMIN
      ================================================= */}

      <Route
        path="/clients"
        element={
          <ProtectedRoute
            allowedRoles={[
              "organization_admin"
            ]}
          >
            <ClientCampaigns />
          </ProtectedRoute>
        }
      />


      <Route
        path="/clients/create"
        element={
          <ProtectedRoute
            allowedRoles={[
              "organization_admin"
            ]}
          >
            <CreateClient />
          </ProtectedRoute>
        }
      />


      <Route
        path="/clients/:clientId/assign-campaign"
        element={
          <ProtectedRoute
            allowedRoles={[
              "organization_admin"
            ]}
          >
            <AssignCampaigns />
          </ProtectedRoute>
        }
      />


      <Route
        path="/clients/:clientId/invite"
        element={
          <ProtectedRoute
            allowedRoles={[
              "organization_admin"
            ]}
          >
            <InviteClient />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          CAMPAIGNS
          ORGANIZATION ADMIN + MARKETING MANAGER
      ================================================= */}

      <Route
        path="/campaigns"
        element={
          <ProtectedRoute
            allowedRoles={[
              "organization_admin",
              "marketing_manager"
            ]}
          >
            <Campaigns />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          MARKETING MANAGER
      ================================================= */}

      <Route
        path="/campaigns/create"
        element={
          <ProtectedRoute
            allowedRoles={[
              "marketing_manager"
            ]}
          >
            <CreateCampaign />
          </ProtectedRoute>
        }
      />


      <Route
        path="/send-approval"
        element={
          <ProtectedRoute
            allowedRoles={[
              "marketing_manager"
            ]}
          >
            <SendApproval />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          SOCIAL ACCOUNTS
          ORGANIZATION ADMIN + MARKETING MANAGER
      ================================================= */}

      <Route
        path="/social-accounts"
        element={
          <ProtectedRoute
            allowedRoles={[
              "organization_admin",
              "marketing_manager"
            ]}
          >
            <SocialAccounts />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          CONNECT LINKEDIN
          ORGANIZATION ADMIN + MARKETING MANAGER
      ================================================= */}

      <Route
        path="/connect-linkedin"
        element={
          <ProtectedRoute
            allowedRoles={[
              "organization_admin",
              "marketing_manager"
            ]}
          >
            <ConnectLinkedIn />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          SOCIAL POSTS
          MARKETING MANAGER ONLY
      ================================================= */}

      <Route
        path="/social-posts"
        element={
          <ProtectedRoute
            allowedRoles={[
              "marketing_manager"
            ]}
          >
            <SocialPosts />
          </ProtectedRoute>
        }
      />


      <Route
        path="/social-posts/create"
        element={
          <ProtectedRoute
            allowedRoles={[
              "marketing_manager"
            ]}
          >
            <CreatePost />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          CLIENT
      ================================================= */}

      <Route
        path="/client/campaigns"
        element={
          <ProtectedRoute
            allowedRoles={[
              "client"
            ]}
          >
            <ClientCampaigns />
          </ProtectedRoute>
        }
      />


      <Route
        path="/client/approvals"
        element={
          <ProtectedRoute
            allowedRoles={[
              "client"
            ]}
          >
            <Approvals />
          </ProtectedRoute>
        }
      />


      <Route
        path="/client/approvals/:approvalId"
        element={
          <ProtectedRoute
            allowedRoles={[
              "client"
            ]}
          >
            <ApprovalDetails />
          </ProtectedRoute>
        }
      />


      {/* ================================================
          FALLBACK
      ================================================= */}

      <Route
        path="*"
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />


    </Routes>

  );

}


export default AppRoutes;
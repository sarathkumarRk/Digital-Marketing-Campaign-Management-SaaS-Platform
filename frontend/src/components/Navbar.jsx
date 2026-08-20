import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";


function Navbar() {


  const token =
    localStorage.getItem(
      "access_token"
    );


  let role = "";


  // =================================
  // GET USER ROLE
  // =================================

  if (token) {

    try {

      const decodedToken =
        jwtDecode(token);


      role =
        decodedToken.role ||
        "";

    }

    catch (error) {

      console.error(error);

      localStorage.clear();

    }

  }


  // =================================
  // LOGOUT
  // =================================

  const logout = () => {

    localStorage.clear();

    window.location.href =
      "/login";

  };


  return (

    <div className="bg-blue-600 text-white px-6 py-3 flex items-center gap-4 flex-wrap">


      {/* =========================
          LOGO
      ========================= */}

      <Link
        to="/"
        className="text-xl font-bold mr-6"
      >

        Digital Marketing SaaS

      </Link>


      {/* =========================
          PUBLIC
      ========================= */}

      {!token && (

        <>

          <Link
            to="/login"
            className="hover:underline"
          >

            Login

          </Link>


          <Link
            to="/register"
            className="hover:underline"
          >

            Register

          </Link>

        </>

      )}


      {/* =========================
          SUPER ADMIN
      ========================= */}

      {role === "super_admin" && (

        <>

          <Link
            to="/admin/organizations"
            className="hover:underline"
          >

            Organizations

          </Link>


          <Link
            to="/admin/users"
            className="hover:underline"
          >

            Users

          </Link>


          <Link
            to="/admin/subscriptions"
            className="hover:underline"
          >

            Subscriptions

          </Link>


          <Link
            to="/admin/analytics"
            className="hover:underline"
          >

            Analytics

          </Link>


          {/* SUPER ADMIN ONLY */}

          <Link
            to="/admin/subscription"
            className="hover:underline"
          >

            Subscription

          </Link>

        </>

      )}


      {/* =========================
          ORGANIZATION ADMIN
      ========================= */}

      {role === "organization_admin" && (

        <>

          <Link
            to="/dashboard"
            className="hover:underline"
          >

            Dashboard

          </Link>


          <Link
            to="/clients"
            className="hover:underline"
          >

            Clients

          </Link>


          <Link
            to="/clients/create"
            className="hover:underline"
          >

            Create Client

          </Link>


          <Link
            to="/campaigns"
            className="hover:underline"
          >

            Campaigns

          </Link>


          <Link
            to="/social-accounts"
            className="hover:underline"
          >

            Social Accounts

          </Link>


          <Link
            to="/connect-linkedin"
            className="hover:underline"
          >

            Connect LinkedIn

          </Link>


          {/* NO SUBSCRIPTION FOR ORGANIZATION ADMIN */}

        </>

      )}


      {/* =========================
          MARKETING MANAGER
      ========================= */}

      {role === "marketing_manager" && (

        <>

          <Link
            to="/campaigns"
            className="hover:underline"
          >

            Campaigns

          </Link>


          <Link
            to="/campaigns/create"
            className="hover:underline"
          >

            Create Campaign

          </Link>


          <Link
            to="/send-approval"
            className="hover:underline"
          >

            Send Approval

          </Link>


          <Link
            to="/social-accounts"
            className="hover:underline"
          >

            Social Accounts

          </Link>


          <Link
            to="/connect-linkedin"
            className="hover:underline"
          >

            Connect LinkedIn

          </Link>


          <Link
            to="/social-posts"
            className="hover:underline"
          >

            Social Posts

          </Link>


          <Link
            to="/social-posts/create"
            className="hover:underline"
          >

            Create Post

          </Link>

        </>

      )}


      {/* =========================
          CLIENT
      ========================= */}

      {role === "client" && (

        <>

          <Link
            to="/client/campaigns"
            className="hover:underline"
          >

            My Campaigns

          </Link>


          <Link
            to="/client/approvals"
            className="hover:underline"
          >

            Approvals

          </Link>

        </>

      )}


      {/* =========================
          LOGOUT
      ========================= */}

      {token && (

        <button
          onClick={logout}
          className="ml-auto bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >

          Logout

        </button>

      )}


    </div>

  );

}


export default Navbar;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import API from "../../api/axios";


function Login() {

  const navigate = useNavigate();


  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();


    setLoading(true);


    try {

      const response = await API.post(

        "/auth/login",

        {
          email,
          password
        }

      );


      const token =
        response.data.access_token;


      const decoded =
        jwtDecode(token);


      console.log(
        "Decoded Token:",
        decoded
      );


      const role =
        decoded.role;


      if (!role) {

        alert(
          "Role not found in token"
        );

        setLoading(false);

        return;

      }


      localStorage.setItem(

        "access_token",

        token

      );


      localStorage.setItem(

        "role",

        role

      );


      alert(
        "Login successful"
      );


      setTimeout(() => {

        if (
          role === "super_admin"
        ) {

          navigate(
            "/admin/organizations"
          );

        }


        else if (
          role === "organization_admin"
        ) {

          navigate(
            "/dashboard"
          );

        }


        else if (
          role === "marketing_manager"
        ) {

          navigate(
            "/campaigns"
          );

        }


        else if (
          role === "client"
        ) {

          navigate(
            "/client/campaigns"
          );

        }


        else {

          alert(
            "Invalid user role"
          );

          navigate(
            "/login"
          );

        }

      }, 500);

    }

    catch (error) {

      console.error(error);


      alert(

        error.response?.data?.detail ||
        "Login failed"

      );


      setLoading(false);

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white border border-blue-200 rounded-xl shadow-lg p-8">


        <h1 className="text-3xl font-bold text-blue-700 text-center">

          Login

        </h1>


        <p className="text-center text-gray-500 mt-2 mb-8">

          Welcome back

        </p>


        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >


          <input

            type="email"

            placeholder="Email"

            value={email}

            onChange={(event) =>
              setEmail(
                event.target.value
              )
            }

            className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"

            required

          />


          <input

            type="password"

            placeholder="Password"

            value={password}

            onChange={(event) =>
              setPassword(
                event.target.value
              )
            }

            className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"

            required

          />


          <button

            type="submit"

            disabled={loading}

            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50"

          >

            {loading
              ? "Logging in..."
              : "Login"}

          </button>


        </form>

      </div>

    </div>

  );

}


export default Login;
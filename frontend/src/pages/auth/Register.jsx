import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../api/axios";


function Register() {

  const navigate = useNavigate();


  const [formData, setFormData] = useState({

    organization_name: "",

    organization_id: "",

    full_name: "",

    email: "",

    password: "",

    role: "organization_admin"

  });


  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;


    setFormData({

      ...formData,

      [name]: value

    });

  };


  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();


    try {

      const payload = {

        full_name:
          formData.full_name,

        email:
          formData.email,

        password:
          formData.password,

        role:
          formData.role

      };


      if (
        formData.role ===
        "organization_admin"
      ) {

        payload.organization_name =
          formData.organization_name;

      }

      else {

        payload.organization_id =
          Number(
            formData.organization_id
          );

      }


      const response = await API.post(

        "/auth/register",

        payload

      );


      alert(
        response.data.message
      );


      navigate("/login");


    }

    catch (error) {

      alert(

        error.response?.data?.detail ||
        "Registration failed"

      );

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white border border-blue-200 rounded-xl shadow-lg p-8">


        <h1 className="text-3xl font-bold text-blue-700 text-center">

          Register

        </h1>


        <p className="text-center text-gray-500 mt-2 mb-8">

          Create your account

        </p>


        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >


          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            required
          />


          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            required
          />


          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            required
          />


          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 bg-white"
          >

            <option value="organization_admin">
              Organization Admin
            </option>

            <option value="super_admin">
              Super Admin
            </option>

            <option value="marketing_manager">
              Marketing Manager
            </option>

            <option value="client">
              Client
            </option>

          </select>


          {formData.role ===
            "organization_admin" && (

            <input
              type="text"
              name="organization_name"
              placeholder="Organization Name"
              value={formData.organization_name}
              onChange={handleChange}
              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
              required
            />

          )}


          {formData.role !==
            "organization_admin" && (

            <input
              type="number"
              name="organization_id"
              placeholder="Organization ID"
              value={formData.organization_id}
              onChange={handleChange}
              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
              required
            />

          )}


          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
          >

            Register

          </button>


        </form>

      </div>

    </div>

  );

}


export default Register;
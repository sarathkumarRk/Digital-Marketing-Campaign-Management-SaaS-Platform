import { useState } from "react";
import API from "../../api/axios";


function CreateClient() {

  const [formData, setFormData] = useState({

    company_name: "",

    contact_name: "",

    email: "",

    phone: ""

  });


  const [loading, setLoading] =
    useState(false);


  // ==========================================================
  // HANDLE INPUT CHANGE
  // ==========================================================

  const handleChange = (event) => {

    setFormData({

      ...formData,

      [event.target.name]:
        event.target.value

    });

  };


  // ==========================================================
  // CREATE CLIENT
  // POST /clients/
  // ==========================================================

  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();


    try {

      setLoading(true);


      const response = await API.post(

        "/clients/",

        formData

      );


      alert(

        response.data.message ||
        "Client created successfully"

      );


      // Clear Form

      setFormData({

        company_name: "",

        contact_name: "",

        email: "",

        phone: ""

      });


    }

    catch (error) {

      console.error(error);


      alert(

        error.response?.data?.detail ||
        "Failed to create client"

      );

    }

    finally {

      setLoading(false);

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-lg bg-white border border-blue-200 rounded-xl shadow-lg p-8">


        {/* ==================================================
            HEADER
        ================================================== */}

        <h1 className="text-3xl font-bold text-blue-700 text-center">

          Create Client

        </h1>


        <p className="text-center text-gray-500 mt-2 mb-8">

          Add a new client to your organization

        </p>


        {/* ==================================================
            CREATE CLIENT FORM
        ================================================== */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >


          {/* COMPANY NAME */}

          <div>

            <label className="block text-blue-700 font-semibold mb-2">

              Company Name

            </label>


            <input

              type="text"

              name="company_name"

              placeholder="Enter company name"

              value={
                formData.company_name
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

              required

            />

          </div>


          {/* CONTACT NAME */}

          <div>

            <label className="block text-blue-700 font-semibold mb-2">

              Contact Name

            </label>


            <input

              type="text"

              name="contact_name"

              placeholder="Enter contact name"

              value={
                formData.contact_name
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

              required

            />

          </div>


          {/* EMAIL */}

          <div>

            <label className="block text-blue-700 font-semibold mb-2">

              Email Address

            </label>


            <input

              type="email"

              name="email"

              placeholder="Enter email address"

              value={
                formData.email
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

              required

            />

          </div>


          {/* PHONE */}

          <div>

            <label className="block text-blue-700 font-semibold mb-2">

              Phone Number

            </label>


            <input

              type="text"

              name="phone"

              placeholder="Enter phone number"

              value={
                formData.phone
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

              required

            />

          </div>


          {/* SUBMIT BUTTON */}

          <button

            type="submit"

            disabled={loading}

            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-lg"

          >

            {loading
              ? "Creating..."
              : "Create Client"
            }

          </button>


        </form>


      </div>

    </div>

  );

}


export default CreateClient;
import { useState } from "react";
import API from "../../api/axios";


function CreateCampaign() {

  const [formData, setFormData] = useState({

    client_id: "",

    name: "",

    description: "",

    budget: "",

    start_date: "",

    end_date: ""

  });


  const handleChange = (event) => {

    setFormData({

      ...formData,

      [event.target.name]:
        event.target.value

    });

  };


  const handleSubmit = async (event) => {

    event.preventDefault();


    try {

      const response = await API.post(

        "/campaigns/",

        formData

      );


      alert(
        response.data.message ||
        "Campaign created successfully"
      );


      console.log(
        response.data
      );


      setFormData({

        client_id: "",

        name: "",

        description: "",

        budget: "",

        start_date: "",

        end_date: ""

      });

    }

    catch (error) {

      console.error(error);


      alert(

        error.response?.data?.detail ||
        "Failed to create campaign"

      );

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4 py-10">


      <div className="w-full max-w-2xl bg-white border border-blue-200 rounded-xl shadow-lg p-8">


        {/* ==================================================
            HEADER
        ================================================== */}

        <h1 className="text-3xl font-bold text-blue-700 text-center">

          Create Campaign

        </h1>


        <p className="text-center text-gray-500 mt-2 mb-8">

          Create a new marketing campaign

        </p>


        {/* ==================================================
            FORM
        ================================================== */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >


          {/* ==================================================
              CLIENT ID
          ================================================== */}

          <div>

            <label className="block text-sm font-semibold text-blue-700 mb-2">

              Client ID

            </label>


            <input

              type="number"

              name="client_id"

              placeholder="Enter Client ID"

              value={
                formData.client_id
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"

              required

            />

          </div>


          {/* ==================================================
              CAMPAIGN NAME
          ================================================== */}

          <div>

            <label className="block text-sm font-semibold text-blue-700 mb-2">

              Campaign Name

            </label>


            <input

              type="text"

              name="name"

              placeholder="Enter Campaign Name"

              value={
                formData.name
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"

              required

            />

          </div>


          {/* ==================================================
              DESCRIPTION
          ================================================== */}

          <div>

            <label className="block text-sm font-semibold text-blue-700 mb-2">

              Description

            </label>


            <textarea

              name="description"

              placeholder="Enter Campaign Description"

              value={
                formData.description
              }

              onChange={
                handleChange
              }

              rows="5"

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 resize-none"

              required

            />

          </div>


          {/* ==================================================
              BUDGET
          ================================================== */}

          <div>

            <label className="block text-sm font-semibold text-blue-700 mb-2">

              Budget

            </label>


            <input

              type="number"

              name="budget"

              placeholder="Enter Campaign Budget"

              value={
                formData.budget
              }

              onChange={
                handleChange
              }

              min="0"

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"

              required

            />

          </div>


          {/* ==================================================
              START DATE
          ================================================== */}

          <div>

            <label className="block text-sm font-semibold text-blue-700 mb-2">

              Start Date

            </label>


            <input

              type="date"

              name="start_date"

              value={
                formData.start_date
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"

              required

            />

          </div>


          {/* ==================================================
              END DATE
          ================================================== */}

          <div>

            <label className="block text-sm font-semibold text-blue-700 mb-2">

              End Date

            </label>


            <input

              type="date"

              name="end_date"

              value={
                formData.end_date
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"

              required

            />

          </div>


          {/* ==================================================
              SUBMIT BUTTON
          ================================================== */}

          <button

            type="submit"

            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"

          >

            Create Campaign

          </button>


        </form>


      </div>


    </div>

  );

}


export default CreateCampaign;
import { useState } from "react";
import API from "../../api/axios";


function SendApproval() {

  const [campaignId, setCampaignId] =
    useState("");


  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();


    try {

      const response = await API.post(

        `/approvals/${campaignId}`

      );


      alert(

        response.data.message ||
        "Campaign sent for approval successfully"

      );


      console.log(
        response.data
      );


      setCampaignId("");

    }

    catch (error) {

      console.error(error);


      alert(

        error.response?.data?.detail ||
        "Failed to send campaign for approval"

      );

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">


      <div className="w-full max-w-md bg-white border border-blue-200 rounded-xl shadow-lg p-8">


        {/* ==================================================
            HEADER
        ================================================== */}

        <h1 className="text-3xl font-bold text-blue-700 text-center">

          Send Campaign for Approval

        </h1>


        <p className="text-center text-gray-500 mt-2 mb-8">

          Enter the campaign ID to send it for client approval

        </p>


        {/* ==================================================
            FORM
        ================================================== */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >


          {/* ==================================================
              CAMPAIGN ID
          ================================================== */}

          <div>

            <label className="block text-sm font-semibold text-blue-700 mb-2">

              Campaign ID

            </label>


            <input

              type="number"

              placeholder="Enter Campaign ID"

              value={campaignId}

              onChange={(event) =>

                setCampaignId(
                  event.target.value
                )

              }

              min="1"

              required

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"

            />

          </div>


          {/* ==================================================
              SUBMIT BUTTON
          ================================================== */}

          <button

            type="submit"

            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"

          >

            Send for Approval

          </button>


        </form>


      </div>


    </div>

  );

}


export default SendApproval;
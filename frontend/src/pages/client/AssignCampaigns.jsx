import { useState } from "react";
import API from "../../api/axios";


function AssignCampaigns() {

  const [clientId, setClientId] =
    useState("");

  const [campaignId, setCampaignId] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  // ==========================================================
  // ASSIGN CAMPAIGN
  // POST /clients/{client_id}/campaigns/{campaign_id}
  // ==========================================================

  const handleAssign = async (
    event
  ) => {

    event.preventDefault();


    if (!clientId || !campaignId) {

      alert(
        "Client ID and Campaign ID are required"
      );

      return;

    }


    try {

      setLoading(true);


      const response = await API.post(

        `/clients/${clientId}/campaigns/${campaignId}`

      );


      alert(

        response.data.message ||
        "Campaign assigned successfully"

      );


      setClientId("");

      setCampaignId("");


    }

    catch (error) {

      console.error(error);


      alert(

        error.response?.data?.detail ||
        "Failed to assign campaign"

      );

    }

    finally {

      setLoading(false);

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white border border-blue-200 rounded-xl shadow-lg p-8">


        {/* ==================================================
            HEADER
        ================================================== */}

        <h1 className="text-3xl font-bold text-blue-700 text-center">

          Assign Campaign

        </h1>


        <p className="text-center text-gray-500 mt-2 mb-8">

          Assign a campaign to a client

        </p>


        {/* ==================================================
            FORM
        ================================================== */}

        <form
          onSubmit={handleAssign}
          className="space-y-5"
        >


          {/* CLIENT ID */}

          <div>

            <label className="block text-blue-700 font-semibold mb-2">

              Client ID

            </label>


            <input

              type="number"

              placeholder="Enter Client ID"

              value={clientId}

              onChange={(event) =>
                setClientId(
                  event.target.value
                )
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

              required

            />

          </div>


          {/* CAMPAIGN ID */}

          <div>

            <label className="block text-blue-700 font-semibold mb-2">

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

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

              required

            />

          </div>


          {/* ASSIGN BUTTON */}

          <button

            type="submit"

            disabled={loading}

            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-lg"

          >

            {loading
              ? "Assigning..."
              : "Assign Campaign"
            }

          </button>


        </form>


      </div>

    </div>

  );

}


export default AssignCampaigns;
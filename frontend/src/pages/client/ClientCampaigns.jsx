import { useState } from "react";
import API from "../../api/axios";


function ClientCampaigns() {

  const [clientId, setClientId] =
    useState("");

  const [campaigns, setCampaigns] =
    useState([]);

  const [loading, setLoading] =
    useState(false);


  // ==========================================================
  // GET CLIENT CAMPAIGNS
  // GET /clients/{client_id}/campaigns
  // ==========================================================

  const getCampaigns = async (
    event
  ) => {

    event.preventDefault();


    if (!clientId) {

      alert(
        "Client ID is required"
      );

      return;

    }


    try {

      setLoading(true);


      const response = await API.get(

        `/clients/${clientId}/campaigns`

      );


      setCampaigns(
        response.data
      );

    }

    catch (error) {

      console.error(error);


      alert(

        error.response?.data?.detail ||
        "Failed to get campaigns"

      );


      setCampaigns([]);

    }

    finally {

      setLoading(false);

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 px-4 py-10">


      <div className="max-w-4xl mx-auto">


        {/* ==================================================
            HEADER + SEARCH
        ================================================== */}

        <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 mb-6">


          <h1 className="text-3xl font-bold text-blue-700 text-center">

            Client Campaign History

          </h1>


          <p className="text-center text-gray-500 mt-2 mb-6">

            View all campaigns assigned to a client

          </p>


          {/* ==================================================
              SEARCH FORM
          ================================================== */}

          <form
            onSubmit={getCampaigns}
            className="flex flex-col sm:flex-row gap-3"
          >


            <input

              type="number"

              placeholder="Enter Client ID"

              value={clientId}

              onChange={(event) =>
                setClientId(
                  event.target.value
                )
              }

              className="flex-1 border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

              required

            />


            <button

              type="submit"

              disabled={loading}

              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold px-6 py-3 rounded-lg"

            >

              {loading
                ? "Loading..."
                : "Get Campaigns"
              }

            </button>


          </form>


        </div>


        {/* ==================================================
            EMPTY STATE
        ================================================== */}

        {!loading &&
          clientId &&
          campaigns.length === 0 && (

            <div className="bg-white border border-blue-200 rounded-xl shadow-md p-8 text-center">


              <p className="text-gray-500 text-lg">

                No campaigns found

              </p>


            </div>

          )}


        {/* ==================================================
            CAMPAIGN LIST
        ================================================== */}

        <div className="space-y-5">


          {campaigns.map((campaign) => (

            <div

              key={campaign.id}

              className="bg-white border border-blue-200 rounded-xl shadow-lg p-6"

            >


              {/* ==========================================
                  CAMPAIGN HEADER
              ========================================== */}

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">


                <h2 className="text-xl font-bold text-blue-700">

                  {campaign.name}

                </h2>


                <span className="border border-blue-200 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold">

                  {campaign.status}

                </span>


              </div>


              {/* ==========================================
                  CAMPAIGN DETAILS
              ========================================== */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                <div className="border border-blue-100 rounded-lg p-4">


                  <p className="text-sm text-gray-500">

                    Campaign ID

                  </p>


                  <p className="text-lg font-semibold text-blue-700">

                    {campaign.id}

                  </p>


                </div>


                <div className="border border-blue-100 rounded-lg p-4">


                  <p className="text-sm text-gray-500">

                    Status

                  </p>


                  <p className="text-lg font-semibold text-blue-700">

                    {campaign.status}

                  </p>


                </div>


              </div>


            </div>

          ))}


        </div>


      </div>


    </div>

  );

}


export default ClientCampaigns;
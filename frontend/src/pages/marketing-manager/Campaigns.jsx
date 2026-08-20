import { useEffect, useState } from "react";
import API from "../../api/axios";


function Campaigns() {

  const [campaigns, setCampaigns] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  // ==========================================================
  // GET CAMPAIGNS
  // GET /campaigns/
  // ==========================================================

  const getCampaigns = async () => {

    try {

      setLoading(true);


      const response = await API.get(
        "/campaigns/"
      );


      setCampaigns(
        response.data
      );

    }

    catch (error) {

      console.error(error);

      setCampaigns([]);

    }

    finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    getCampaigns();

  }, []);


  return (

    <div className="min-h-screen bg-blue-50 px-4 py-10">


      <div className="max-w-6xl mx-auto">


        {/* ==================================================
            PAGE HEADER
        ================================================== */}

        <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 mb-6">


          <h1 className="text-3xl font-bold text-blue-700 text-center">

            Campaigns

          </h1>


          <p className="text-center text-gray-500 mt-2">

            View and manage all campaigns

          </p>


        </div>


        {/* ==================================================
            LOADING
        ================================================== */}

        {loading && (

          <div className="bg-white border border-blue-200 rounded-xl shadow-md p-8 text-center">


            <p className="text-blue-700 font-semibold">

              Loading campaigns...

            </p>


          </div>

        )}


        {/* ==================================================
            EMPTY STATE
        ================================================== */}

        {!loading &&
          campaigns.length === 0 && (

            <div className="bg-white border border-blue-200 rounded-xl shadow-md p-8 text-center">


              <p className="text-gray-500 text-lg">

                No campaigns found

              </p>


            </div>

          )}


        {/* ==================================================
            CAMPAIGNS LIST
        ================================================== */}

        {!loading &&
          campaigns.length > 0 && (

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">


              {campaigns.map(
                (campaign) => (

                  <div

                    key={campaign.id}

                    className="bg-white border border-blue-200 rounded-xl shadow-lg p-6"

                  >


                    {/* ======================================
                        HEADER
                    ====================================== */}

                    <div className="flex items-start justify-between gap-4 mb-5">


                      <div>


                        <p className="text-sm text-gray-500">

                          Campaign ID

                        </p>


                        <p className="text-xl font-bold text-blue-700">

                          #{campaign.id}

                        </p>


                      </div>


                      <span className="bg-blue-50 border border-blue-200 text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold">

                        {campaign.status}

                      </span>


                    </div>


                    {/* ======================================
                        CAMPAIGN NAME
                    ====================================== */}

                    <h2 className="text-xl font-bold text-blue-700 mb-3">

                      {campaign.name}

                    </h2>


                    {/* ======================================
                        DESCRIPTION
                    ====================================== */}

                    <div className="border border-blue-100 rounded-lg p-4 mb-4">


                      <p className="text-sm text-gray-500 mb-1">

                        Description

                      </p>


                      <p className="text-gray-700">

                        {campaign.description ||
                          "No description"
                        }

                      </p>


                    </div>


                    {/* ======================================
                        BUDGET
                    ====================================== */}

                    <div className="border border-blue-100 rounded-lg p-4 mb-4">


                      <p className="text-sm text-gray-500">

                        Budget

                      </p>


                      <p className="text-lg font-semibold text-blue-700">

                        {campaign.budget}

                      </p>


                    </div>


                    {/* ======================================
                        STATUS
                    ====================================== */}

                    <div className="border border-blue-100 rounded-lg p-4 mb-4">


                      <p className="text-sm text-gray-500">

                        Status

                      </p>


                      <p className="text-lg font-semibold text-blue-700">

                        {campaign.status}

                      </p>


                    </div>


                    {/* ======================================
                        DATES
                    ====================================== */}

                    <div className="grid grid-cols-1 gap-3">


                      <div className="border border-blue-100 rounded-lg p-4">


                        <p className="text-sm text-gray-500">

                          Start Date

                        </p>


                        <p className="font-semibold text-blue-700">

                          {campaign.start_date}

                        </p>


                      </div>


                      <div className="border border-blue-100 rounded-lg p-4">


                        <p className="text-sm text-gray-500">

                          End Date

                        </p>


                        <p className="font-semibold text-blue-700">

                          {campaign.end_date}

                        </p>


                      </div>


                    </div>


                  </div>

                )
              )}


            </div>

          )}


      </div>


    </div>

  );

}


export default Campaigns;
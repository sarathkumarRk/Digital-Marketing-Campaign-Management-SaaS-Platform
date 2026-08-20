import { useEffect, useState } from "react";

import API from "../../api/axios";


function Dashboard() {

  const [dashboard, setDashboard] =
    useState(null);

  const [loading, setLoading] =
    useState(true);


  // ==========================================================
  // GET DASHBOARD
  // GET /dashboard/
  // ==========================================================

  const getDashboard = async () => {

    try {

      setLoading(true);


      const response = await API.get(

        "/dashboard/"

      );


      setDashboard(
        response.data
      );

    }

    catch (error) {

      console.error(

        error.response?.data ||
        error.message

      );


      setDashboard(
        null
      );

    }

    finally {

      setLoading(
        false
      );

    }

  };


  useEffect(() => {

    getDashboard();

  }, []);


  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {

    return (

      <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">


        <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


          <p className="text-blue-700 text-lg font-semibold">

            Loading Dashboard...

          </p>


        </div>


      </div>

    );

  }


  // ==========================================================
  // ERROR / EMPTY DATA
  // ==========================================================

  if (!dashboard) {

    return (

      <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">


        <div className="w-full max-w-md bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


          <h2 className="text-2xl font-bold text-blue-700">

            Dashboard Not Available

          </h2>


          <p className="text-gray-500 mt-3">

            Dashboard data not found

          </p>


          <button

            onClick={getDashboard}

            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg"

          >

            Try Again

          </button>


        </div>


      </div>

    );

  }


  return (

    <div className="min-h-screen bg-blue-50 px-4 py-10">


      <div className="max-w-7xl mx-auto">


        {/* ==================================================
            HEADER
        ================================================== */}

        <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 mb-6">


          <h1 className="text-3xl font-bold text-blue-700 text-center">

            Organization Dashboard

          </h1>


          <p className="text-center text-gray-500 mt-2">

            Monitor your campaigns and marketing performance

          </p>


        </div>


        {/* ==================================================
            OVERVIEW
        ================================================== */}

        <h2 className="text-2xl font-bold text-blue-700 mb-4">

          Overview

        </h2>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">


          {/* ACTIVE CAMPAIGNS */}

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6">


            <p className="text-gray-500 text-sm">

              Active Campaigns

            </p>


            <h3 className="text-3xl font-bold text-blue-700 mt-3">

              {dashboard.active_campaigns || 0}

            </h3>


          </div>


          {/* TOTAL CLIENTS */}

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6">


            <p className="text-gray-500 text-sm">

              Total Clients

            </p>


            <h3 className="text-3xl font-bold text-blue-700 mt-3">

              {dashboard.total_clients || 0}

            </h3>


          </div>


          {/* SCHEDULED POSTS */}

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6">


            <p className="text-gray-500 text-sm">

              Scheduled Posts

            </p>


            <h3 className="text-3xl font-bold text-blue-700 mt-3">

              {dashboard.scheduled_posts || 0}

            </h3>


          </div>


          {/* MONTHLY SPEND */}

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6">


            <p className="text-gray-500 text-sm">

              Monthly Spend

            </p>


            <h3 className="text-3xl font-bold text-blue-700 mt-3">

              ₹ {dashboard.monthly_spend || 0}

            </h3>


          </div>


        </div>


        {/* ==================================================
            CAMPAIGN PERFORMANCE
        ================================================== */}

        <h2 className="text-2xl font-bold text-blue-700 mb-4">

          Campaign Performance

        </h2>


        <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6">


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">


            {/* IMPRESSIONS */}

            <div className="border border-blue-100 rounded-lg p-5">


              <p className="text-gray-500 text-sm">

                Impressions

              </p>


              <p className="text-2xl font-bold text-blue-700 mt-2">

                {
                  dashboard.campaign_performance
                    ?.impressions || 0
                }

              </p>


            </div>


            {/* CLICKS */}

            <div className="border border-blue-100 rounded-lg p-5">


              <p className="text-gray-500 text-sm">

                Clicks

              </p>


              <p className="text-2xl font-bold text-blue-700 mt-2">

                {
                  dashboard.campaign_performance
                    ?.clicks || 0
                }

              </p>


            </div>


            {/* LIKES */}

            <div className="border border-blue-100 rounded-lg p-5">


              <p className="text-gray-500 text-sm">

                Likes

              </p>


              <p className="text-2xl font-bold text-blue-700 mt-2">

                {
                  dashboard.campaign_performance
                    ?.likes || 0
                }

              </p>


            </div>


            {/* SHARES */}

            <div className="border border-blue-100 rounded-lg p-5">


              <p className="text-gray-500 text-sm">

                Shares

              </p>


              <p className="text-2xl font-bold text-blue-700 mt-2">

                {
                  dashboard.campaign_performance
                    ?.shares || 0
                }

              </p>


            </div>


            {/* CONVERSIONS */}

            <div className="border border-blue-100 rounded-lg p-5">


              <p className="text-gray-500 text-sm">

                Conversions

              </p>


              <p className="text-2xl font-bold text-blue-700 mt-2">

                {
                  dashboard.campaign_performance
                    ?.conversions || 0
                }

              </p>


            </div>


            {/* ENGAGEMENT RATE */}

            <div className="border border-blue-100 rounded-lg p-5">


              <p className="text-gray-500 text-sm">

                Engagement Rate

              </p>


              <p className="text-2xl font-bold text-blue-700 mt-2">

                {
                  dashboard.campaign_performance
                    ?.engagement_rate || 0
                }
                %

              </p>


            </div>


          </div>


        </div>


      </div>


    </div>

  );

}


export default Dashboard;
import { useEffect, useState } from "react";

import API from "../../api/axios";


function Analytics() {

  const [analytics, setAnalytics] =
    useState(null);

  const [loading, setLoading] =
    useState(true);


  // ==========================================================
  // GET PLATFORM ANALYTICS
  // ==========================================================

  const getAnalytics = async () => {

    try {

      const response = await API.get(
        "/admin/analytics"
      );


      setAnalytics(
        response.data
      );

    }

    catch (error) {

      console.log(
        error.response?.data ||
        error.message
      );

    }

    finally {

      setLoading(
        false
      );

    }

  };


  useEffect(() => {

    getAnalytics();

  }, []);


  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {

    return (

      <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

        <p className="text-blue-700 text-lg font-semibold">

          Loading Platform Analytics...

        </p>

      </div>

    );

  }


  // ==========================================================
  // NO DATA
  // ==========================================================

  if (!analytics) {

    return (

      <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

        <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">

          <h2 className="text-xl font-bold text-blue-700">

            Analytics Not Available

          </h2>


          <p className="text-gray-500 mt-2">

            Platform analytics data could not be loaded.

          </p>

        </div>

      </div>

    );

  }


  return (

    <div className="min-h-screen bg-blue-50 px-4 py-10">


      <div className="max-w-5xl mx-auto">


        {/* ==================================================
            TITLE
        ================================================== */}

        <div className="text-center mb-10">


          <h1 className="text-3xl font-bold text-blue-700">

            Platform Analytics

          </h1>


          <p className="text-gray-500 mt-2">

            Overview of your entire platform

          </p>


        </div>


        {/* ==================================================
            ANALYTICS CARDS
        ================================================== */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


          {/* ==================================================
              TOTAL ORGANIZATIONS
          ================================================== */}

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 text-center">


            <p className="text-gray-500 font-medium">

              Total Organizations

            </p>


            <h2 className="text-4xl font-bold text-blue-700 mt-4">

              {analytics.total_organizations}

            </h2>


          </div>


          {/* ==================================================
              TOTAL USERS
          ================================================== */}

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 text-center">


            <p className="text-gray-500 font-medium">

              Total Users

            </p>


            <h2 className="text-4xl font-bold text-blue-700 mt-4">

              {analytics.total_users}

            </h2>


          </div>


          {/* ==================================================
              TOTAL SUBSCRIPTIONS
          ================================================== */}

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 text-center">


            <p className="text-gray-500 font-medium">

              Total Subscriptions

            </p>


            <h2 className="text-4xl font-bold text-blue-700 mt-4">

              {analytics.total_subscriptions}

            </h2>


          </div>


        </div>


      </div>


    </div>

  );

}


export default Analytics;
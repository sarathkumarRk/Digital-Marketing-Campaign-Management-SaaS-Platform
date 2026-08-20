import { useEffect, useState } from "react";

import API from "../../api/axios";


function Subscriptions() {

  const [subscriptions, setSubscriptions] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  // ==========================================================
  // GET ALL SUBSCRIPTIONS
  // ==========================================================

  const getSubscriptions = async () => {

    try {

      const response = await API.get(
        "/admin/subscriptions"
      );


      setSubscriptions(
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

    getSubscriptions();

  }, []);


  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {

    return (

      <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

        <p className="text-blue-700 text-lg font-semibold">

          Loading Subscriptions...

        </p>

      </div>

    );

  }


  return (

    <div className="min-h-screen bg-blue-50 px-4 py-10">


      <div className="max-w-6xl mx-auto">


        {/* ==================================================
            TITLE
        ================================================== */}

        <div className="text-center mb-10">


          <h1 className="text-3xl font-bold text-blue-700">

            Subscriptions

          </h1>


          <p className="text-gray-500 mt-2">

            Monitor all organization subscriptions

          </p>


        </div>


        {/* ==================================================
            EMPTY STATE
        ================================================== */}

        {subscriptions.length === 0 && (

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


            <h2 className="text-xl font-bold text-blue-700">

              No Subscriptions Found

            </h2>


            <p className="text-gray-500 mt-2">

              There are currently no subscriptions available.

            </p>


          </div>

        )}


        {/* ==================================================
            SUBSCRIPTION CARDS
        ================================================== */}

        {subscriptions.length > 0 && (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">


            {subscriptions.map((subscription) => (

              <div

                key={subscription.id}

                className="bg-white border border-blue-200 rounded-xl shadow-lg p-6"

              >


                {/* ==========================================
                    CARD HEADER
                =========================================== */}

                <div className="flex items-center justify-between mb-6">


                  <h2 className="text-lg font-bold text-blue-700">

                    Subscription

                  </h2>


                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold">

                    ID: {subscription.id}

                  </span>


                </div>


                {/* ==========================================
                    ORGANIZATION ID
                =========================================== */}

                <div className="border-b border-blue-100 pb-4 mb-4">


                  <p className="text-sm text-gray-500">

                    Organization ID

                  </p>


                  <p className="text-lg font-semibold text-blue-700 mt-1">

                    {subscription.organization_id}

                  </p>


                </div>


                {/* ==========================================
                    PLAN
                =========================================== */}

                <div className="border-b border-blue-100 pb-4 mb-4">


                  <p className="text-sm text-gray-500">

                    Plan

                  </p>


                  <p className="text-lg font-semibold text-blue-700 mt-1">

                    {subscription.plan || "Not Available"}

                  </p>


                </div>


                {/* ==========================================
                    STATUS
                =========================================== */}

                <div>


                  <p className="text-sm text-gray-500">

                    Status

                  </p>


                  <p className="text-lg font-semibold text-blue-700 mt-1">

                    {subscription.status || "Not Available"}

                  </p>


                </div>


              </div>

            ))}


          </div>

        )}


      </div>


    </div>

  );

}


export default Subscriptions;
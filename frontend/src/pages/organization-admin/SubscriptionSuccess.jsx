import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../api/axios";


function SubscriptionSuccess() {

  const navigate = useNavigate();


  const [subscription, setSubscription] =
    useState(null);


  const [loading, setLoading] =
    useState(true);


  // ==========================================================
  // GET CURRENT SUBSCRIPTION
  // ==========================================================

  const getSubscription = async () => {

    try {

      const response = await API.get(
        "/subscriptions/"
      );


      setSubscription(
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

    getSubscription();

  }, []);


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">


      <div className="w-full max-w-md bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


        {/* ==================================================
            SUCCESS ICON
        ================================================== */}

        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-blue-100 flex items-center justify-center">


          <span className="text-4xl text-blue-600">

            ✓

          </span>


        </div>


        {/* ==================================================
            TITLE
        ================================================== */}

        <h1 className="text-3xl font-bold text-blue-700">


          Payment Successful


        </h1>


        <p className="text-gray-500 mt-3 mb-6">


          Your subscription has been activated successfully.


        </p>


        {/* ==================================================
            LOADING
        ================================================== */}

        {loading && (

          <div className="border border-blue-100 bg-blue-50 rounded-lg p-4 mb-6">


            <p className="text-blue-700">


              Loading subscription details...


            </p>


          </div>

        )}


        {/* ==================================================
            SUBSCRIPTION DETAILS
        ================================================== */}

        {!loading && subscription && (

          <div className="border border-blue-200 bg-blue-50 rounded-lg p-5 text-left mb-6">


            <h2 className="text-lg font-bold text-blue-700 text-center mb-4">


              Subscription Details


            </h2>


            <div className="border-b border-blue-100 pb-3 mb-3">


              <p className="text-sm text-gray-500">


                Current Plan


              </p>


              <p className="text-lg font-bold text-blue-700 mt-1">


                {subscription.plan}


              </p>


            </div>


            <div>


              <p className="text-sm text-gray-500">


                Status


              </p>


              <p className="text-lg font-bold text-blue-700 mt-1">


                {subscription.status}


              </p>


            </div>


          </div>

        )}


        {/* ==================================================
            BUTTON
        ================================================== */}

        <button

          onClick={() =>
            navigate("/subscription")
          }

          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"

        >


          View Subscription


        </button>


      </div>


    </div>

  );

}


export default SubscriptionSuccess;
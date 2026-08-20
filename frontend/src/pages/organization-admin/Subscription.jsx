import { useEffect, useState } from "react";

import API from "../../api/axios";


function Subscription() {


  const [subscription, setSubscription] =
    useState(null);


  const [loading, setLoading] =
    useState(true);


  const [organizationId, setOrganizationId] =
    useState("");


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


      if (
        response.data?.organization_id
      ) {

        setOrganizationId(
          response.data.organization_id
        );

      }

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


  // ==========================================================
  // CHECKOUT
  // BACKEND EXPECTS:
  // {
  //   organization_id: int,
  //   plan: str
  // }
  // ==========================================================

  const handleCheckout = async (
    plan
  ) => {

    if (!organizationId) {

      alert(
        "Organization ID is required"
      );

      return;

    }


    try {

      const response = await API.post(

        "/subscriptions/checkout",

        {

          organization_id:
            Number(
              organizationId
            ),

          plan:
            plan

        }

      );


      if (
        response.data.checkout_url
      ) {

        window.location.href =
          response.data.checkout_url;

      }

      else {

        alert(

          response.data.message ||
          "Subscription updated successfully"

        );


        getSubscription();

      }

    }

    catch (error) {

      console.log(
        error.response?.data
      );


      alert(

        error.response?.data?.detail ||
        "Subscription checkout failed"

      );

    }

  };


  if (loading) {

    return (

      <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

        <div className="text-blue-700 text-lg font-semibold">

          Loading Subscription...

        </div>

      </div>

    );

  }


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4 py-10">


      <div className="w-full max-w-4xl">


        {/* ==================================================
            TITLE
        ================================================== */}

        <div className="text-center mb-8">


          <h1 className="text-3xl font-bold text-blue-700">

            Subscription

          </h1>


          <p className="text-gray-500 mt-2">

            Manage your organization subscription plan

          </p>


        </div>


        {/* ==================================================
            ORGANIZATION ID
        ================================================== */}

        <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 mb-8">


          <label className="block text-blue-700 font-semibold mb-2">

            Organization ID

          </label>


          <input

            type="number"

            placeholder="Enter Organization ID"

            value={organizationId}

            onChange={(event) =>
              setOrganizationId(
                event.target.value
              )
            }

            className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"

            required

          />


        </div>


        {/* ==================================================
            CURRENT SUBSCRIPTION
        ================================================== */}

        {subscription && (

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 mb-8">


            <h2 className="text-xl font-bold text-blue-700 mb-5">

              Current Subscription

            </h2>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">


              <div className="border border-blue-100 rounded-lg p-4 bg-blue-50">


                <p className="text-sm text-gray-500">

                  Organization ID

                </p>


                <p className="text-lg font-bold text-blue-700 mt-1">

                  {
                    subscription.organization_id
                  }

                </p>


              </div>


              <div className="border border-blue-100 rounded-lg p-4 bg-blue-50">


                <p className="text-sm text-gray-500">

                  Current Plan

                </p>


                <p className="text-lg font-bold text-blue-700 mt-1">

                  {
                    subscription.plan
                  }

                </p>


              </div>


              <div className="border border-blue-100 rounded-lg p-4 bg-blue-50">


                <p className="text-sm text-gray-500">

                  Status

                </p>


                <p className="text-lg font-bold text-blue-700 mt-1">

                  {
                    subscription.status
                  }

                </p>


              </div>


            </div>


          </div>

        )}


        {/* ==================================================
            PLANS
        ================================================== */}

        <h2 className="text-2xl font-bold text-blue-700 text-center mb-6">

          Choose Your Plan

        </h2>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


          {/* ==================================================
              STARTER
          ================================================== */}

          <div className="bg-white border border-blue-200 rounded-xl shadow-md p-6 text-center">


            <h3 className="text-xl font-bold text-blue-700">

              Starter

            </h3>


            <p className="text-gray-500 mt-3">

              Best for small teams

            </p>


            <ul className="text-left text-gray-600 mt-6 space-y-2">

              <li>
                ✓ Basic campaign management
              </li>

              <li>
                ✓ Client management
              </li>

              <li>
                ✓ Basic analytics
              </li>

            </ul>


            <button

              onClick={() =>
                handleCheckout(
                  "Starter"
                )
              }

              className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"

            >

              Choose Starter

            </button>


          </div>


          {/* ==================================================
              PROFESSIONAL
          ================================================== */}

          <div className="bg-white border-2 border-blue-500 rounded-xl shadow-lg p-6 text-center">


            <p className="text-blue-600 font-semibold text-sm mb-3">

              MOST POPULAR

            </p>


            <h3 className="text-xl font-bold text-blue-700">

              Professional

            </h3>


            <p className="text-gray-500 mt-3">

              Best for growing teams

            </p>


            <ul className="text-left text-gray-600 mt-6 space-y-2">

              <li>
                ✓ Advanced campaigns
              </li>

              <li>
                ✓ Social media scheduling
              </li>

              <li>
                ✓ Advanced analytics
              </li>

              <li>
                ✓ More team members
              </li>

            </ul>


            <button

              onClick={() =>
                handleCheckout(
                  "Professional"
                )
              }

              className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"

            >

              Choose Professional

            </button>


          </div>


          {/* ==================================================
              ENTERPRISE
          ================================================== */}

          <div className="bg-white border border-blue-200 rounded-xl shadow-md p-6 text-center">


            <h3 className="text-xl font-bold text-blue-700">

              Enterprise

            </h3>


            <p className="text-gray-500 mt-3">

              Best for large organizations

            </p>


            <ul className="text-left text-gray-600 mt-6 space-y-2">

              <li>
                ✓ Unlimited campaigns
              </li>

              <li>
                ✓ Advanced reporting
              </li>

              <li>
                ✓ Priority support
              </li>

              <li>
                ✓ Enterprise features
              </li>

            </ul>


            <button

              onClick={() =>
                handleCheckout(
                  "Enterprise"
                )
              }

              className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"

            >

              Choose Enterprise

            </button>


          </div>


        </div>


      </div>


    </div>

  );

}


export default Subscription;
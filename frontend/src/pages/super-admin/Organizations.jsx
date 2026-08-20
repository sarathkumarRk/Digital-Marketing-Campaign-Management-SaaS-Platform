import { useEffect, useState } from "react";

import API from "../../api/axios";


function Organizations() {

  const [organizations, setOrganizations] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  // ==========================================================
  // GET ORGANIZATIONS
  // ==========================================================

  const getOrganizations = async () => {

    try {

      const response = await API.get(
        "/admin/organizations"
      );


      setOrganizations(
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

    getOrganizations();

  }, []);


  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {

    return (

      <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

        <p className="text-blue-700 text-lg font-semibold">

          Loading Organizations...

        </p>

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

            Organizations

          </h1>


          <p className="text-gray-500 mt-2">

            Manage and view all organizations

          </p>


        </div>


        {/* ==================================================
            EMPTY STATE
        ================================================== */}

        {organizations.length === 0 && (

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


            <h2 className="text-xl font-bold text-blue-700">

              No Organizations Found

            </h2>


            <p className="text-gray-500 mt-2">

              There are currently no organizations available.

            </p>


          </div>

        )}


        {/* ==================================================
            ORGANIZATION LIST
        ================================================== */}

        {organizations.length > 0 && (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


            {organizations.map((organization) => (

              <div

                key={organization.id}

                className="bg-white border border-blue-200 rounded-xl shadow-lg p-6"

              >


                <div className="flex items-center justify-between mb-5">


                  <h2 className="text-xl font-bold text-blue-700">

                    {organization.name}

                  </h2>


                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold">

                    ID: {organization.id}

                  </span>


                </div>


                <div className="border-t border-blue-100 pt-4">


                  <p className="text-sm text-gray-500">

                    Subscription Plan

                  </p>


                  <p className="text-lg font-semibold text-blue-700 mt-1">

                    {organization.subscription_plan || "Not Available"}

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


export default Organizations;
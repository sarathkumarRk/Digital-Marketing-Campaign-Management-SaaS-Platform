import { useEffect, useState } from "react";

import API from "../../api/axios";


function Users() {

  const [users, setUsers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  // ==========================================================
  // GET ALL USERS
  // ==========================================================

  const getUsers = async () => {

    try {

      const response = await API.get(
        "/users/all"
      );


      setUsers(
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

    getUsers();

  }, []);


  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {

    return (

      <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

        <p className="text-blue-700 text-lg font-semibold">

          Loading Users...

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

            All Users

          </h1>


          <p className="text-gray-500 mt-2">

            View and manage all platform users

          </p>


        </div>


        {/* ==================================================
            EMPTY STATE
        ================================================== */}

        {users.length === 0 && (

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


            <h2 className="text-xl font-bold text-blue-700">

              No Users Found

            </h2>


            <p className="text-gray-500 mt-2">

              There are currently no users available.

            </p>


          </div>

        )}


        {/* ==================================================
            USERS LIST
        ================================================== */}

        {users.length > 0 && (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


            {users.map((user) => (

              <div

                key={user.id}

                className="bg-white border border-blue-200 rounded-xl shadow-lg p-6"

              >


                {/* ==========================================
                    HEADER
                =========================================== */}

                <div className="flex items-center justify-between gap-4 mb-5">


                  <h2 className="text-xl font-bold text-blue-700 truncate">

                    {user.full_name}

                  </h2>


                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold whitespace-nowrap">

                    ID: {user.id}

                  </span>


                </div>


                {/* ==========================================
                    EMAIL
                =========================================== */}

                <div className="border-t border-blue-100 pt-4">


                  <p className="text-sm text-gray-500">

                    Email

                  </p>


                  <p className="text-gray-700 break-all mt-1">

                    {user.email}

                  </p>


                </div>


                {/* ==========================================
                    ROLE
                =========================================== */}

                <div className="border-t border-blue-100 pt-4 mt-4">


                  <p className="text-sm text-gray-500">

                    Role

                  </p>


                  <p className="text-blue-700 font-semibold mt-1 capitalize">

                    {
                      user.role
                        ?.replace(
                          "_",
                          " "
                        )
                    }

                  </p>


                </div>


                {/* ==========================================
                    ORGANIZATION ID
                =========================================== */}

                <div className="border-t border-blue-100 pt-4 mt-4">


                  <p className="text-sm text-gray-500">

                    Organization ID

                  </p>


                  <p className="text-gray-700 font-semibold mt-1">

                    {user.organization_id}

                  </p>


                </div>


                {/* ==========================================
                    STATUS
                =========================================== */}

                <div className="border-t border-blue-100 pt-4 mt-4">


                  <p className="text-sm text-gray-500">

                    Status

                  </p>


                  <span className="inline-block mt-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold">

                    {
                      user.is_active
                        ? "Active"
                        : "Inactive"
                    }

                  </span>


                </div>


              </div>

            ))}


          </div>

        )}


      </div>


    </div>

  );

}


export default Users;
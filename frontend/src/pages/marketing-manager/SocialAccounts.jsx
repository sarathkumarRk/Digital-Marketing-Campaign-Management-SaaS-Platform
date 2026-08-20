import { useEffect, useState } from "react";
import API from "../../api/axios";


function SocialAccounts() {

  const [accounts, setAccounts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  // ==========================================================
  // GET SOCIAL ACCOUNTS
  // GET /social-accounts/
  // ==========================================================

  const getAccounts = async () => {

    try {

      setLoading(true);


      const response = await API.get(

        "/social-accounts/"

      );


      setAccounts(
        response.data
      );

    }

    catch (error) {

      console.error(
        error
      );


      setAccounts([]);

    }

    finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    getAccounts();

  }, []);


  // ==========================================================
  // DISCONNECT SOCIAL ACCOUNT
  // DELETE /social-accounts/{accountId}
  // ==========================================================

  const handleDisconnect = async (
    accountId
  ) => {

    const confirmDisconnect =
      window.confirm(
        "Are you sure you want to disconnect this account?"
      );


    if (!confirmDisconnect) {

      return;

    }


    try {

      const response = await API.delete(

        `/social-accounts/${accountId}`

      );


      alert(

        response.data.message ||
        "Account disconnected successfully"

      );


      getAccounts();

    }

    catch (error) {

      console.error(
        error
      );


      alert(

        error.response?.data?.detail ||
        "Failed to disconnect account"

      );

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 px-4 py-10">


      <div className="max-w-5xl mx-auto">


        {/* ==================================================
            HEADER
        ================================================== */}

        <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 mb-6">


          <h1 className="text-3xl font-bold text-blue-700 text-center">

            Social Accounts

          </h1>


          <p className="text-center text-gray-500 mt-2">

            Manage your connected social media accounts

          </p>


        </div>


        {/* ==================================================
            LOADING
        ================================================== */}

        {loading && (

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


            <p className="text-blue-700 font-semibold">

              Loading social accounts...

            </p>


          </div>

        )}


        {/* ==================================================
            EMPTY STATE
        ================================================== */}

        {!loading &&
          accounts.length === 0 && (

            <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


              <p className="text-gray-500">

                No social accounts connected

              </p>


            </div>

          )}


        {/* ==================================================
            ACCOUNTS LIST
        ================================================== */}

        {!loading &&
          accounts.length > 0 && (

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


              {accounts.map((account) => (

                <div

                  key={account.id}

                  className="bg-white border border-blue-200 rounded-xl shadow-lg p-6"

                >


                  {/* ======================================
                      PLATFORM
                  ====================================== */}

                  <div className="mb-5">


                    <p className="text-sm text-gray-500 mb-1">

                      Platform

                    </p>


                    <p className="text-xl font-bold text-blue-700">

                      {account.platform}

                    </p>


                  </div>


                  {/* ======================================
                      ACCOUNT NAME
                  ====================================== */}

                  <div className="border border-blue-100 rounded-lg p-4 mb-5">


                    <p className="text-sm text-gray-500 mb-1">

                      Account

                    </p>


                    <p className="font-semibold text-gray-700">

                      {account.account_name}

                    </p>


                  </div>


                  {/* ======================================
                      DISCONNECT BUTTON
                  ====================================== */}

                  <button

                    onClick={() =>
                      handleDisconnect(
                        account.id
                      )
                    }

                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"

                  >

                    Disconnect

                  </button>


                </div>

              ))}


            </div>

          )}


      </div>


    </div>

  );

}


export default SocialAccounts;
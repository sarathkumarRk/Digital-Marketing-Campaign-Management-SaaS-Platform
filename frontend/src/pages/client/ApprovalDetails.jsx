import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import API from "../../api/axios";


function ApprovalDetails() {

  const { approvalId } =
    useParams();


  const [approval, setApproval] =
    useState(null);


  const [loading, setLoading] =
    useState(true);


  useEffect(() => {

    const getApproval =
      async () => {

        try {

          const response =
            await API.get(
              `/approvals/${approvalId}`
            );


          setApproval(
            response.data
          );

        }

        catch (error) {

          console.error(error);

        }

        finally {

          setLoading(false);

        }

      };


    getApproval();

  }, [approvalId]);


  if (loading) {

    return (

      <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

        <p className="text-blue-700 font-semibold">

          Loading...

        </p>

      </div>

    );

  }


  if (!approval) {

    return (

      <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

        <div className="w-full max-w-md bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">

          <h2 className="text-xl font-bold text-blue-700">

            Approval Not Found

          </h2>

        </div>

      </div>

    );

  }


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

      <div className="w-full max-w-lg bg-white border border-blue-200 rounded-xl shadow-lg p-8">


        {/* =============================
            TITLE
        ============================= */}

        <h1 className="text-3xl font-bold text-blue-700 text-center">

          Approval Details

        </h1>


        <p className="text-center text-gray-500 mt-2 mb-8">

          View campaign approval information

        </p>


        {/* =============================
            DETAILS
        ============================= */}

        <div className="space-y-4">


          {/* APPROVAL ID */}

          <div className="border border-blue-100 rounded-lg p-4">

            <p className="text-sm text-gray-500">

              Approval ID

            </p>


            <p className="text-lg font-semibold text-blue-700 mt-1">

              {approval.id}

            </p>

          </div>


          {/* CAMPAIGN ID */}

          <div className="border border-blue-100 rounded-lg p-4">

            <p className="text-sm text-gray-500">

              Campaign ID

            </p>


            <p className="text-lg font-semibold text-blue-700 mt-1">

              {approval.campaign_id}

            </p>

          </div>


          {/* CLIENT ID */}

          <div className="border border-blue-100 rounded-lg p-4">

            <p className="text-sm text-gray-500">

              Client ID

            </p>


            <p className="text-lg font-semibold text-blue-700 mt-1">

              {approval.client_id}

            </p>

          </div>


          {/* STATUS */}

          <div className="border border-blue-100 rounded-lg p-4">

            <p className="text-sm text-gray-500">

              Status

            </p>


            <p className="text-lg font-semibold text-blue-700 mt-1">

              {approval.status}

            </p>

          </div>


          {/* COMMENTS */}

          <div className="border border-blue-100 rounded-lg p-4">

            <p className="text-sm text-gray-500">

              Comments

            </p>


            <p className="text-lg font-semibold text-blue-700 mt-1">

              {approval.comments || "No comments"}

            </p>

          </div>


          {/* REVIEWED AT */}

          <div className="border border-blue-100 rounded-lg p-4">

            <p className="text-sm text-gray-500">

              Reviewed At

            </p>


            <p className="text-lg font-semibold text-blue-700 mt-1">

              {approval.reviewed_at || "Not reviewed"}

            </p>

          </div>


        </div>


      </div>

    </div>

  );

}


export default ApprovalDetails;
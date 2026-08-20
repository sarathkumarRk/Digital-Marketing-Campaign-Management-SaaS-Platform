import { useEffect, useState } from "react";
import API from "../../api/axios";


function Approvals() {

  const [approvals, setApprovals] =
    useState([]);

  const [comments, setComments] =
    useState({});


  // ==========================================================
  // GET APPROVALS
  // ==========================================================

  const getApprovals = async () => {

    try {

      const response = await API.get(
        "/approvals/"
      );

      setApprovals(
        response.data
      );

    }

    catch (error) {

      console.error(error);

    }

  };


  useEffect(() => {

    getApprovals();

  }, []);


  // ==========================================================
  // APPROVE CAMPAIGN
  // ==========================================================

  const handleApprove = async (
    approvalId
  ) => {

    try {

      const response = await API.put(
        `/approvals/${approvalId}/approve`
      );

      alert(
        response.data.message ||
        "Campaign approved successfully"
      );

      getApprovals();

    }

    catch (error) {

      alert(
        error.response?.data?.detail ||
        "Failed to approve campaign"
      );

    }

  };


  // ==========================================================
  // REJECT CAMPAIGN
  // ==========================================================

  const handleReject = async (
    approvalId
  ) => {

    const comment =
      comments[approvalId];


    if (!comment?.trim()) {

      alert(
        "Comments are required"
      );

      return;

    }


    try {

      const response = await API.put(

        `/approvals/${approvalId}/reject`,

        null,

        {
          params: {
            comments: comment
          }
        }

      );


      alert(
        response.data.message ||
        "Campaign rejected successfully"
      );


      setComments({
        ...comments,
        [approvalId]: ""
      });


      getApprovals();

    }

    catch (error) {

      alert(

        error.response?.data?.detail ||
        "Failed to reject campaign"

      );

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 px-4 py-10">


      <div className="max-w-4xl mx-auto">


        {/* ==================================================
            PAGE HEADER
        ================================================== */}

        <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 mb-6">


          <h1 className="text-3xl font-bold text-blue-700 text-center">

            Campaign Approvals

          </h1>


          <p className="text-center text-gray-500 mt-2">

            Review and manage your campaign approvals

          </p>


        </div>


        {/* ==================================================
            EMPTY STATE
        ================================================== */}

        {approvals.length === 0 && (

          <div className="bg-white border border-blue-200 rounded-xl shadow-md p-8 text-center">


            <p className="text-gray-500 text-lg">

              No approvals found

            </p>


          </div>

        )}


        {/* ==================================================
            APPROVAL LIST
        ================================================== */}

        <div className="space-y-6">


          {approvals.map((approval) => (

            <div

              key={approval.id}

              className="bg-white border border-blue-200 rounded-xl shadow-lg p-6"

            >


              {/* ==========================================
                  HEADER
              ========================================== */}

              <div className="flex items-center justify-between gap-4 mb-6">


                <h2 className="text-xl font-bold text-blue-700">

                  Approval #{approval.id}

                </h2>


                <span

                  className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                    approval.status === "Pending"
                      ? "bg-blue-100 text-blue-700"
                      : approval.status === "Approved"
                      ? "bg-blue-200 text-blue-800"
                      : "bg-blue-50 text-blue-600"
                  }`}

                >

                  {approval.status}

                </span>


              </div>


              {/* ==========================================
                  DETAILS
              ========================================== */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                <div className="border border-blue-100 rounded-lg p-4">

                  <p className="text-sm text-gray-500">

                    Campaign ID

                  </p>


                  <p className="text-lg font-semibold text-blue-700">

                    {approval.campaign_id}

                  </p>

                </div>


                <div className="border border-blue-100 rounded-lg p-4">

                  <p className="text-sm text-gray-500">

                    Client ID

                  </p>


                  <p className="text-lg font-semibold text-blue-700">

                    {approval.client_id}

                  </p>

                </div>


              </div>


              {/* ==========================================
                  COMMENTS
              ========================================== */}

              <div className="mt-5">


                <p className="text-sm text-gray-500 mb-2">

                  Comments

                </p>


                <div className="border border-blue-100 rounded-lg p-4 text-gray-700">

                  {approval.comments || "No comments"}

                </div>


              </div>


              {/* ==========================================
                  PENDING ACTIONS
              ========================================== */}

              {approval.status === "Pending" && (

                <div className="mt-6 border-t border-blue-100 pt-6">


                  <label className="block text-blue-700 font-semibold mb-2">

                    Rejection Comments

                  </label>


                  <textarea

                    placeholder="Enter rejection comments"

                    value={
                      comments[approval.id] || ""
                    }

                    onChange={(event) =>

                      setComments({

                        ...comments,

                        [approval.id]:
                          event.target.value

                      })

                    }

                    className="w-full min-h-28 border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

                  />


                  <div className="flex flex-col sm:flex-row gap-3 mt-4">


                    <button

                      onClick={() =>
                        handleApprove(
                          approval.id
                        )
                      }

                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"

                    >

                      Approve Campaign

                    </button>


                    <button

                      onClick={() =>
                        handleReject(
                          approval.id
                        )
                      }

                      className="flex-1 border border-blue-600 text-blue-700 hover:bg-blue-50 font-semibold py-3 rounded-lg"

                    >

                      Reject Campaign

                    </button>


                  </div>


                </div>

              )}


            </div>

          ))}


        </div>


      </div>


    </div>

  );

}


export default Approvals;
import API from "../../api/axios";


function ConnectLinkedIn() {

  const handleConnect = async () => {

    try {

      const response = await API.get(

        "/social-accounts/linkedin/connect"

      );


      window.location.href =
        response.data.authorization_url;

    }

    catch (error) {

      console.error(error);


      alert(

        error.response?.data?.detail ||
        "Failed to connect LinkedIn"

      );

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">


      <div className="w-full max-w-md bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


        <h1 className="text-3xl font-bold text-blue-700">

          Connect LinkedIn

        </h1>


        <p className="text-gray-500 mt-3 mb-8">

          Connect your LinkedIn account to manage
          your social media campaigns.

        </p>


        <button

          onClick={handleConnect}

          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition"

        >

          Connect LinkedIn

        </button>


      </div>


    </div>

  );

}


export default ConnectLinkedIn;
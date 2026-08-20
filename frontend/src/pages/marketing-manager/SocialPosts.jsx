import { useEffect, useState } from "react";
import API from "../../api/axios";


function SocialPosts() {

  const [posts, setPosts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  // ==========================================================
  // GET POSTS
  // GET /social-posts/
  // ==========================================================

  const getPosts = async () => {

    try {

      setLoading(true);


      const response = await API.get(

        "/social-posts/"

      );


      setPosts(
        response.data
      );

    }

    catch (error) {

      console.error(
        error
      );


      setPosts([]);

    }

    finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    getPosts();

  }, []);


  // ==========================================================
  // PUBLISH POST
  // POST /social-posts/{post_id}/publish
  // ==========================================================

  const handlePublish = async (
    postId
  ) => {

    try {

      const response = await API.post(

        `/social-posts/${postId}/publish`

      );


      alert(

        response.data.message ||
        "Post published successfully"

      );


      getPosts();

    }

    catch (error) {

      console.error(error);


      alert(

        error.response?.data?.detail?.message ||
        error.response?.data?.detail ||
        "Failed to publish post"

      );

    }

  };


  // ==========================================================
  // GET POST STATUS
  // GET /social-posts/{post_id}/status
  // ==========================================================

  const handleStatus = async (
    postId
  ) => {

    try {

      const response = await API.get(

        `/social-posts/${postId}/status`

      );


      alert(

        JSON.stringify(
          response.data,
          null,
          2
        )

      );

    }

    catch (error) {

      console.error(error);


      alert(

        error.response?.data?.detail ||
        "Failed to get post status"

      );

    }

  };


  // ==========================================================
  // CANCEL POST
  // DELETE /social-posts/{post_id}
  // ==========================================================

  const handleCancel = async (
    postId
  ) => {

    const confirmCancel =
      window.confirm(
        "Are you sure you want to cancel this post?"
      );


    if (!confirmCancel) {

      return;

    }


    try {

      const response = await API.delete(

        `/social-posts/${postId}`

      );


      alert(

        response.data.message ||
        "Post cancelled successfully"

      );


      getPosts();

    }

    catch (error) {

      console.error(error);


      alert(

        error.response?.data?.detail ||
        "Failed to cancel post"

      );

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 px-4 py-10">


      <div className="max-w-6xl mx-auto">


        {/* ==================================================
            HEADER
        ================================================== */}

        <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-6 mb-6">


          <h1 className="text-3xl font-bold text-blue-700 text-center">

            Social Posts

          </h1>


          <p className="text-center text-gray-500 mt-2">

            Manage, publish and track your social media posts

          </p>


        </div>


        {/* ==================================================
            LOADING
        ================================================== */}

        {loading && (

          <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


            <p className="text-blue-700 font-semibold">

              Loading social posts...

            </p>


          </div>

        )}


        {/* ==================================================
            EMPTY STATE
        ================================================== */}

        {!loading &&
          posts.length === 0 && (

            <div className="bg-white border border-blue-200 rounded-xl shadow-lg p-8 text-center">


              <p className="text-gray-500 text-lg">

                No posts found

              </p>


            </div>

          )}


        {/* ==================================================
            POSTS LIST
        ================================================== */}

        {!loading &&
          posts.length > 0 && (

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">


              {posts.map((post) => (

                <div

                  key={post.id}

                  className="bg-white border border-blue-200 rounded-xl shadow-lg p-6"

                >


                  {/* ======================================
                      POST HEADER
                  ====================================== */}

                  <div className="flex items-center justify-between gap-4 mb-5">


                    <div>


                      <p className="text-sm text-gray-500">

                        Post ID

                      </p>


                      <p className="text-xl font-bold text-blue-700">

                        #{post.id}

                      </p>


                    </div>


                    <span className="bg-blue-50 border border-blue-200 text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold">

                      {post.status}

                    </span>


                  </div>


                  {/* ======================================
                      CONTENT
                  ====================================== */}

                  <div className="border border-blue-100 rounded-lg p-4 mb-4">


                    <p className="text-sm text-gray-500 mb-2">

                      Content

                    </p>


                    <p className="text-gray-700 whitespace-pre-wrap break-words">

                      {post.content ||
                        "No content"
                      }

                    </p>


                  </div>


                  {/* ======================================
                      SCHEDULED AT
                  ====================================== */}

                  <div className="border border-blue-100 rounded-lg p-4 mb-5">


                    <p className="text-sm text-gray-500 mb-1">

                      Scheduled At

                    </p>


                    <p className="font-semibold text-blue-700">

                      {post.scheduled_at ||
                        "Not scheduled"
                      }

                    </p>


                  </div>


                  {/* ======================================
                      ACTION BUTTONS
                  ====================================== */}

                  <div className="space-y-3">


                    <button

                      onClick={() =>
                        handlePublish(
                          post.id
                        )
                      }

                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"

                    >

                      Publish

                    </button>


                    <button

                      onClick={() =>
                        handleStatus(
                          post.id
                        )
                      }

                      className="w-full border border-blue-600 hover:bg-blue-50 text-blue-700 font-semibold py-3 rounded-lg"

                    >

                      Check Status

                    </button>


                    <button

                      onClick={() =>
                        handleCancel(
                          post.id
                        )
                      }

                      className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg"

                    >

                      Cancel

                    </button>


                  </div>


                </div>

              ))}


            </div>

          )}


      </div>


    </div>

  );

}


export default SocialPosts;
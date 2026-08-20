import { useState } from "react";
import API from "../../api/axios";


function CreatePost() {

  const [formData, setFormData] =
    useState({

      campaign_id: "",

      social_account_id: "",

      content: "",

      scheduled_at: ""

    });


  const [image, setImage] =
    useState(null);


  const [createdPost, setCreatedPost] =
    useState(null);


  const [loading, setLoading] =
    useState(false);


  const handleChange = (event) => {

    setFormData({

      ...formData,

      [event.target.name]:
        event.target.value

    });

  };


  // ==========================================================
  // CREATE POST
  // POST /social-posts/
  // ==========================================================

  const handleCreatePost = async (
    event
  ) => {

    event.preventDefault();


    try {

      setLoading(
        true
      );


      const payload = {

        campaign_id:
          Number(
            formData.campaign_id
          ),

        social_account_id:
          Number(
            formData.social_account_id
          ),

        content:
          formData.content,

        scheduled_at:
          formData.scheduled_at
            ? new Date(
                formData.scheduled_at
              ).toISOString()
            : null

      };


      const response = await API.post(

        "/social-posts/",

        payload

      );


      setCreatedPost(
        response.data
      );


      alert(
        "Post created successfully"
      );

    }

    catch (error) {

      alert(

        error.response?.data?.detail ||
        "Failed to create post"

      );

    }

    finally {

      setLoading(
        false
      );

    }

  };


  // ==========================================================
  // UPLOAD POST IMAGE
  // POST /social-posts/{post_id}/media
  // ==========================================================

  const handleUploadImage = async () => {

    if (!createdPost) {

      alert(
        "Create post first"
      );

      return;

    }


    if (!image) {

      alert(
        "Select an image"
      );

      return;

    }


    try {

      setLoading(
        true
      );


      const uploadData =
        new FormData();


      uploadData.append(

        "file",

        image

      );


      const response =
        await API.post(

          `/social-posts/${createdPost.id}/media`,

          uploadData

        );


      setCreatedPost(
        response.data
      );


      alert(
        "Image uploaded successfully"
      );

    }

    catch (error) {

      alert(

        error.response?.data?.detail ||
        "Failed to upload image"

      );

    }

    finally {

      setLoading(
        false
      );

    }

  };


  // ==========================================================
  // SCHEDULE POST
  // POST /social-posts/{post_id}/schedule
  //
  // Backend does NOT accept scheduled_at in request body.
  // scheduled_at must already be saved while creating the post.
  // ==========================================================

  const handleSchedulePost = async () => {

    if (!createdPost) {

      alert(
        "Create post first"
      );

      return;

    }


    if (!createdPost.scheduled_at) {

      alert(
        "Scheduled time is required. Create a new post with schedule date and time."
      );

      return;

    }


    try {

      setLoading(
        true
      );


      const response =
        await API.post(

          `/social-posts/${createdPost.id}/schedule`

        );


      setCreatedPost(
        response.data
      );


      alert(
        "Post scheduled successfully"
      );

    }

    catch (error) {

      alert(

        error.response?.data?.detail ||
        "Failed to schedule post"

      );

    }

    finally {

      setLoading(
        false
      );

    }

  };


  return (

    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4 py-10">


      <div className="w-full max-w-2xl bg-white border border-blue-200 rounded-xl shadow-lg p-8">


        {/* ==================================================
            TITLE
        ================================================== */}

        <h1 className="text-3xl font-bold text-blue-700 text-center">

          Create Social Post

        </h1>


        <p className="text-center text-blue-500 mt-2 mb-8">

          Create, upload media and schedule your social post

        </p>


        {/* ==================================================
            CREATE POST
        ================================================== */}

        <form
          onSubmit={
            handleCreatePost
          }
          className="space-y-5"
        >


          {/* CAMPAIGN ID */}

          <div>

            <label className="block text-blue-700 font-medium mb-2">

              Campaign ID

            </label>


            <input

              type="number"

              name="campaign_id"

              placeholder="Enter Campaign ID"

              value={
                formData.campaign_id
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"

              required

            />

          </div>


          {/* SOCIAL ACCOUNT ID */}

          <div>

            <label className="block text-blue-700 font-medium mb-2">

              Social Account ID

            </label>


            <input

              type="number"

              name="social_account_id"

              placeholder="Enter Social Account ID"

              value={
                formData.social_account_id
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"

              required

            />

          </div>


          {/* CONTENT */}

          <div>

            <label className="block text-blue-700 font-medium mb-2">

              Post Content

            </label>


            <textarea

              name="content"

              placeholder="Write your post content"

              value={
                formData.content
              }

              onChange={
                handleChange
              }

              rows="5"

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none resize-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"

              required

            />

          </div>


          {/* SCHEDULE DATE */}

          <div>

            <label className="block text-blue-700 font-medium mb-2">

              Schedule Date and Time

            </label>


            <input

              type="datetime-local"

              name="scheduled_at"

              value={
                formData.scheduled_at
              }

              onChange={
                handleChange
              }

              className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"

              required

            />

          </div>


          <button

            type="submit"

            disabled={loading}

            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-lg"

          >

            {

              loading
                ? "Creating..."
                : "Create Post"

            }

          </button>


        </form>


        {/* ==================================================
            CREATED POST STATUS
        ================================================== */}

        {createdPost && (

          <div className="mt-8 border border-blue-200 rounded-lg p-5 bg-blue-50">


            <h2 className="text-lg font-bold text-blue-700">

              Post Created Successfully

            </h2>


            <div className="mt-4 space-y-2 text-blue-600">


              <p>

                Post ID:
                {" "}
                {createdPost.id}

              </p>


              <p>

                Campaign ID:
                {" "}
                {createdPost.campaign_id}

              </p>


              <p>

                Social Account ID:
                {" "}
                {createdPost.social_account_id}

              </p>


              <p>

                Status:
                {" "}
                {createdPost.status}

              </p>


              <p>

                Scheduled At:
                {" "}

                {
                  createdPost.scheduled_at
                    ? new Date(
                        createdPost.scheduled_at
                      ).toLocaleString()
                    : "Not scheduled"
                }

              </p>


            </div>


          </div>

        )}


        {/* ==================================================
            UPLOAD IMAGE
        ================================================== */}

        <div className="mt-8 pt-6 border-t border-blue-200">


          <h2 className="text-xl font-bold text-blue-700">

            Upload Post Image

          </h2>


          <p className="text-blue-500 mt-1 mb-4">

            Select an image for this post

          </p>


          <input

            type="file"

            accept="image/*"

            disabled={
              !createdPost
            }

            onChange={(event) =>

              setImage(
                event.target.files[0]
              )

            }

            className="w-full border border-blue-200 rounded-lg px-4 py-3 text-blue-700"

          />


          <button

            onClick={
              handleUploadImage
            }

            type="button"

            disabled={
              !createdPost ||
              !image ||
              loading
            }

            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-lg"

          >

            {

              loading
                ? "Uploading..."
                : "Upload Image"

            }

          </button>


        </div>


        {/* ==================================================
            SCHEDULE POST
        ================================================== */}

        <div className="mt-8 pt-6 border-t border-blue-200">


          <h2 className="text-xl font-bold text-blue-700">

            Schedule Post

          </h2>


          <p className="text-blue-500 mt-1 mb-4">

            Your selected schedule time will be used to schedule this post

          </p>


          <button

            onClick={
              handleSchedulePost
            }

            type="button"

            disabled={
              !createdPost ||
              loading ||
              createdPost?.status === "Scheduled"
            }

            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-lg"

          >

            {

              createdPost?.status === "Scheduled"

                ? "Post Scheduled"

                : loading

                  ? "Scheduling..."

                  : "Schedule Post"

            }

          </button>


        </div>


      </div>


    </div>

  );

}


export default CreatePost;
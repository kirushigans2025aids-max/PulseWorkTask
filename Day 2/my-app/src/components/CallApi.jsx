
import React, { useState, useEffect } from "react";

function CallApi() {

  // Store form values
  const [title, setTitle] = useState("");
  const [userId, setUserId] = useState("");
  const [body, setBody] = useState("");

  const [submittedData, setSubmittedData] = useState(null);
  const [createdPost, setCreatedPost] = useState(null);
  const [message, setMessage] = useState("");

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("");
    setCreatedPost(null);

    setSubmittedData({
      title: title,
      userId: Number(userId),
      body: body
    });
  };

  // POST API using useEffect
  useEffect(() => {

    if (submittedData === null) {
      return;
    }

    fetch("https://jsonplaceholder.typicode.com/posts", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(submittedData)

    })

    .then((response) => {
      if (!response.ok) {
        throw new Error("Request failed");
      }
      return response.json();
    })

    .then((data) => {

      console.log("Created Post:", data);

      setMessage("Post created successfully!");
      setCreatedPost(data);

      setTitle("");
      setUserId("");
      setBody("");

      setSubmittedData(null);

    })

    .catch((error) => {

      console.log("Error:", error);

      setMessage("Error creating post");
      setCreatedPost(null);

      setSubmittedData(null);

    });

  }, [submittedData]);

  return (
    <div>

      <h1>Create Post</h1>

      <form onSubmit={handleSubmit}>

        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter title"
          required
        />

        <br /><br />

        <label>User ID</label>
        <input
          type="number"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="Enter user ID"
          required
        />

        <br /><br />

        <label>Body</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Enter body"
          required
        />

        <br /><br />

        <button type="submit">Create Post</button>

      </form>

      <h3>{message}</h3>
      {createdPost && (
        <div>
          <h3>Created Post Details</h3>
          <p><strong>ID:</strong> {createdPost.id}</p>
          <p><strong>Title:</strong> {createdPost.title}</p>
          <p><strong>Body:</strong> {createdPost.body}</p>
          <p><strong>User ID:</strong> {createdPost.userId}</p>
        </div>
      )}

    </div>
  );
}

export default CallApi;

import React from "react";
import { useParams, useLocation } from "react-router-dom";

function SingleArticle() {
  const location = useLocation();
  const { id } = useParams();
  console.log(location.state);
  const post = location.state;

  return (
    <div>
      {/* <h1>{post?.title}</h1>
      <div className="">{post?.text}</div> */}
      {post && (
        <>
          <h1>{post.title}</h1>
          <div className="">{post.text}</div>
        </>
      )}
      This is Article with id: {id}
    </div>
  );
}

export default SingleArticle;

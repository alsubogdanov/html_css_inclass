import React from "react";
import { Link } from "react-router-dom";
//rfce
function Articles() {
  const posts = [
    { id: 11, title: "post1", text: "text1" },
    { id: 22, title: "post2", text: "text2" },
    { id: 33, title: "post3", text: "text3" },
    { id: 44, title: "post4", text: "text4" },
  ];
  const postsList = posts.map((item, ind) => (
    <li key={`art-${ind}`}>
      <Link to={`/articles/${item.id}`} state={item}>
        {item.title}
      </Link>
    </li>
  ));
  return <div>{postsList}</div>;
}

export default Articles;

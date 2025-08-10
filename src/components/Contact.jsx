import React from "react";
import { useLocation } from "react-router-dom";

function Contact() {
  const location = useLocation();
  const { welcome, fromLogin } = location.state || {};

  return (
    <div>
      <h2>Панель управления</h2>
      {fromLogin && <p>{welcome}</p>}
    </div>
  );
}

export default Contact;

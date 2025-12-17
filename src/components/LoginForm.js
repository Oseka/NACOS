import React, { useState } from "react";
import "../index.css";
const LoginForm = ({ onSubmit }) => {
  const [accessCode, setAccessCode] = useState("");
  const [fullName, setFullName] = useState("");
  const [position, setPosition] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!accessCode || !fullName || !position) {
      alert("Please fill in all fields.");
      return;
    }

    onSubmit({ accessCode, fullName, position });
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      

      <input
        type="text"
        placeholder="Access Code"
        value={accessCode}
        onChange={(e) => setAccessCode(e.target.value)}
        className="login-input"
      />

      <input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        className="login-input"
      />

      {/* ✅ DROPDOWN */}
      <select
        value={position}
        onChange={(e) => setPosition(e.target.value)}
        className="login-input"
      >
        <option value="">Select Executive Position</option>
        <option value="President">President</option>
        <option value="Vice President">Vice President</option>
        <option value="General Secretary">General Secretary</option>
        <option value="Assistant Secretary">Assistant Secretary</option>
        <option value="Financial Secretary">Financial Secretary</option>
        <option value="Treasurer">Treasurer</option>
        <option value="Social Director">Social Director</option>
        <option value="Public Relations Officer">
          Public Relations Officer
        </option>
        <option value="Welfare Director">Welfare Director</option>
        <option value="Sports Director">Sports Director</option>
      </select>

      <button type="submit" className="login-button">
        Verify & Download
      </button>
    </form>
  );
};

export default LoginForm;

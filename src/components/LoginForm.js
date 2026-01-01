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
      <h2>Executive Portal</h2>

      {/* Access Code - Added id, name, and autocomplete */}
      <input
        id="accessCode"
        name="accessCode"
        type="password"
        autoComplete="current-password"
        placeholder="Access Code"
        value={accessCode}
        onChange={(e) => setAccessCode(e.target.value)}
        className="login-input"
      />

      {/* Full Name - Added id, name, and autocomplete */}
      <input
        id="fullName"
        name="fullName"
        type="text"
        autoComplete="name"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        className="login-input"
      />

      {/* Position - Added id and name */}
      <select
        id="position"
        name="position"
        value={position}
        onChange={(e) => setPosition(e.target.value)}
        className="login-input"
      >
        <option value="">Select Executive Position</option>
        <option value="President">President</option>
        <option value="Vice President">Vice President</option>
        <option value="General Secretary">General Secretary</option>
        <option value="Assistant General Secretary">Assistant General Secretary</option>
        <option value="Financial Secretary">Financial Secretary</option>
        <option value="Treasurer">Treasurer</option>
        <option value="Social Director">Social Director</option>
        <option value="Assistant Social Director">Assistant Social Director</option>
        <option value="Public Relations Officer">Public Relations Officer</option>
        <option value="Welfare Director">Welfare Director</option>
        <option value="Assistant Welfare Director">Assistant Welfare Director</option>
        <option value="Sports Director">Sports Director</option>
        <option value="Assistant Sports Director">Assistant Sports Director</option>
        <option value="Auditor">Auditor</option>
        <option value="Senate">Senate</option>
        <option value="Senate President">Senate President</option>
      </select>
<h4>Please Fill In All Fields Above.</h4>
      <button type="submit" className="login-button">
        Verify & Download
      </button>
    </form>
  );
};

export default LoginForm;
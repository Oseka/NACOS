import React, { useState } from "react";
import LoginForm from "../components/LoginForm";
import CertificateDownload from "../components/CertificateDownload";

const HomePage = () => {
  const [certificate, setCertificate] = useState(null);
  const [userFullName, setUserFullName] = useState("");

  const checkCertificateExists = (path, onSuccess, onError) => {
    const img = new Image();
    img.src = path;
    img.onload = () => onSuccess();
    img.onerror = () => onError();
  };

  const handleLoginSubmit = ({ accessCode, fullName, position }) => {
    if (accessCode !== "12345") {
      alert("Invalid access code.");
      return;
    }
    setUserFullName(fullName);
    const firstName = fullName.trim().split(" ")[0].toLowerCase();
    const formattedPosition = position.trim().toLowerCase().replace(/[^a-z]/g, "");
    const filePath = `/certificates/${firstName}-${formattedPosition}.png`;

    checkCertificateExists(
      filePath,
      () => setCertificate(filePath),
      () => alert("Certificate not found for this Name/Position combination.")
    );
  };

  return (
    <>
      {!certificate ? (
        <LoginForm onSubmit={handleLoginSubmit} />
      ) : (
        <CertificateDownload
          fileUrl={certificate}
          userName={userFullName}
          onReset={() => setCertificate(null)} // Resetting state fixes the button!
        />
      )}
    </>
  );
};

export default HomePage;
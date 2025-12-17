
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CertificateDownload = ({ fileUrl, userName, onReset }) => {
  const navigate = useNavigate();
  const certificateKey = fileUrl.split("/").pop();
  const [downloadCount, setDownloadCount] = useState(0);
  const [downloaders, setDownloaders] = useState([]);

  useEffect(() => {
    const savedCount = localStorage.getItem(`downloads_${certificateKey}`);
    const savedUsers = localStorage.getItem(`download_users_${certificateKey}`);
    if (savedCount) setDownloadCount(parseInt(savedCount));
    if (savedUsers) setDownloaders(JSON.parse(savedUsers));
  }, [certificateKey]);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = certificateKey;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    const newCount = downloadCount + 1;
    setDownloadCount(newCount);
    localStorage.setItem(`downloads_${certificateKey}`, newCount);

    if (!downloaders.includes(userName)) {
      const updatedUsers = [...downloaders, userName];
      setDownloaders(updatedUsers);
      localStorage.setItem(`download_users_${certificateKey}`, JSON.stringify(updatedUsers));
    }
  };

  const handleReturn = () => {
    onReset(); // Clears the view in HomePage
    navigate("/"); // Cleans the URL
  };

  return (
    <div className="certificate-card">
      <div className="success-icon">✓</div>
      <h2>Verified</h2>
      <p>Certificate ready for <strong>{userName}</strong></p>
      
      <button onClick={handleDownload} className="btn-primary">
        Download Now
      </button>
      <div className="history-section">
        <h3>Recent Activity</h3>
        <ul className="downloader-list">
          {downloaders.length === 0 ? (
            <li className="empty-msg">No downloads yet</li>
          ) : (
            downloaders.map((user, index) => (
              <li key={index}>{user}</li>
            ))
          )}
        </ul>
      </div>

      <button onClick={handleReturn} className="btn-secondary">
        Return to Portal
      </button>
    </div>
  );
};

export default CertificateDownload;
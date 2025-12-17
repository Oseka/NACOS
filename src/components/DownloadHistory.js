import React, { useEffect, useState } from "react";
import "../index.css";

function DownloadHistory() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8002/downloads")
      .then(res => res.json())
      .then(data => setRecords(data));
  }, []);

  return (
    <div className="history-container">
      <div className="history-header">
        <h2>Download History</h2>
        <span className="record-count">{records.length} Records Total</span>
      </div>

      {records.length === 0 ? (
        <div className="empty-state">
          <p>No downloads recorded yet.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Position</th>
                <th>Downloads</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {records.map(r => (
                <tr key={r.id}>
                  <td className="font-medium">{r.name}</td>
                  <td><span className="position-badge">{r.position}</span></td>
                  <td>
                    <span className="count-circle">{r.count}</span>
                  </td>
                  <td><span className="status-indicator">Verified</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default DownloadHistory;
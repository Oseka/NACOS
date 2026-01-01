import React from "react";
import "../index.css";

const RolesSection = () => {
  return (
    <section className="roles-container">
      <h2 className="section-title">Executive Offices & Responsibilities</h2>
      
      <div className="roles-grid">
        {/* Executive Offices Group */}
        <div className="role-group">
          <h3>Executive Leadership</h3>
          <div className="role-card">
            <h4>President</h4>
            <p>The chief executive officer of NACOS. Provides overall leadership, presides over meetings, and oversees all activities.</p>
          </div>
          <div className="role-card">
            <h4>Vice President</h4>
            <p>Assists the President in administrative duties and assumes leadership in the President’s absence.</p>
          </div>
          <div className="role-card">
            <h4>General Secretary</h4>
            <p>Responsible for official documentation, record keeping, and preparation of meeting minutes.</p>
          </div>
        </div>

        {/* Social & Welfare Group */}
        <div className="role-group">
          <h3>Social & Welfare</h3>
          <div className="role-card">
            <h4>Social Director</h4>
            <p>Plans and coordinates social events, networking programs, and recreational activities.</p>
          </div>
          <div className="role-card">
            <h4>Welfare Director</h4>
            <p>Ensures the well-being of members, addressing student concerns and support needs.</p>
          </div>
          <div className="role-card">
            <h4>PRO</h4>
            <p>Manages communication, publicity, and the public image of NACOS across all platforms.</p>
          </div>
        </div>

        {/* Legislative Group */}
        <div className="role-group">
          <h3>Legislative Arm</h3>
          <div className="role-card">
            <h4>Senate President</h4>
            <p>Leads the Senate, presides over sessions, and ensures proper legislative procedures.</p>
          </div>
          <div className="role-card">
            <h4>Auditor</h4>
            <p>Examines financial records to ensure transparency and accountability.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RolesSection;
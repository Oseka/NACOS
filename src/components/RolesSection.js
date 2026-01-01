import React from "react";
import "../index.css";

const RolesSection = () => {
  return (
    <section className="roles-container">
      <h2 className="section-title">Executive Offices & Responsibilities</h2>
      
      <div className="roles-grid">
        {/* Group 1: Executive Leadership */}
        <div className="role-group">
          <h3>Executive Leadership</h3>
          <div className="role-card">
            <h4>President</h4>
            <p>Chief executive officer. Provides overall leadership and oversees all association activities.</p>
          </div>
          <div className="role-card">
            <h4>Vice President</h4>
            <p>Assists the President and assumes leadership in their absence.</p>
          </div>
          <div className="role-card">
            <h4>General Secretary</h4>
            <p>Handles official documentation, record keeping, and meeting minutes.</p>
          </div>
          <div className="role-card">
            <h4>Assistant General Secretary</h4>
            <p>Supports the General Secretary in administrative and secretarial duties.</p>
          </div>
        </div>

        {/* Group 2: Financial & Accountability */}
        <div className="role-group">
          <h3>Finance & Records</h3>
          <div className="role-card">
            <h4>Financial Secretary</h4>
            <p>Manages financial records, prepares budgets, and documents all income/expenditure.</p>
          </div>
          <div className="role-card">
            <h4>Treasurer</h4>
            <p>Responsible for safeguarding funds and ensuring proper disbursement of money.</p>
          </div>
          <div className="role-card">
            <h4>Auditor</h4>
            <p>Examines financial records to ensure transparency and accountability.</p>
          </div>
          <div className="role-card">
            <h4>Public Relations Officer (PRO)</h4>
            <p>Manages the public image and official communication across all platforms.</p>
          </div>
        </div>

        {/* Group 3: Student Life & Athletics */}
        <div className="role-group">
          <h3>Student Life & Athletics</h3>
          <div className="role-card">
            <h4>Social Director</h4>
            <p>Coordinates social events, networking programs, and recreational activities.</p>
          </div>
          <div className="role-card">
            <h4>Assistant Social Director</h4>
            <p>Supports the organization and management of all social programs.</p>
          </div>
          <div className="role-card">
            <h4>Sports Director</h4>
            <p>Coordinates sporting activities, competitions, and fitness-related events.</p>
          </div>
          <div className="role-card">
            <h4>Assistant Sports Director</h4>
            <p>Assists with organizing sports programs and managing team events.</p>
          </div>
        </div>

        {/* Group 4: Welfare & Legislative */}
        <div className="role-group">
          <h3>Welfare & Legislative</h3>
          <div className="role-card">
            <h4>Welfare Director</h4>
            <p>Ensures member well-being and addresses student concerns/support needs.</p>
          </div>
          <div className="role-card">
            <h4>Assistant Welfare Director</h4>
            <p>Supports welfare initiatives and student engagement programs.</p>
          </div>
          <div className="role-card">
            <h4>Senate President</h4>
            <p>Leads the Senate, presiding over sessions and legislative procedures.</p>
          </div>
          <div className="role-card">
            <h4>The Senate</h4>
            <p>The legislative body responsible for law-making and executive oversight.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RolesSection;
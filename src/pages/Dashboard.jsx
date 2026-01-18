import React from "react";
import "./Dashboard.css";

// Import logos
import contentLogo from "../assets/images/content_logo.png"; // Microphone icon for Podcaster
import userLogo from "../assets/images/user_logo.png"; // Headphones/Users icon
import systemLogo from "../assets/images/system_logo.png"; // System icon for Activity
import warningLogo from "../assets/images/warning_logo.png";
import pendingLogo from "../assets/images/pending_logo.png";
import podcasterlogo from "../assets/images/podcaster_logo.png"
import listenerlogo from "../assets/images/listener_logo.png"

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="dashboard-subtitle">Overview of Your Podcast Platform</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <img src={podcasterlogo} alt="Podcaster" className="stat-icon" />
          <div className="stat-content">
            <div className="stat-label">Total Podcaster</div>
            <div className="stat-value">2,000</div>
            <div className="stat-change positive">+ 3.8%</div>
          </div>
        </div>

        <div className="stat-card">
          <img src={listenerlogo} alt="Listeners" className="stat-icon" />
          <div className="stat-content">
            <div className="stat-label">Total Listeners</div>
            <div className="stat-value">20,789</div>
            <div className="stat-change positive">+ 8.6%</div>
          </div>
        </div>

        <div className="stat-card">
          <img src={userLogo} alt="Active Users" className="stat-icon" />
          <div className="stat-content">
            <div className="stat-label">Active Users</div>
            <div className="stat-value">22,789</div>
            <div className="stat-change positive">+ 3.2%</div>
          </div>
        </div>

        <div className="stat-card">
          <img src={systemLogo} alt="Total Activity" className="stat-icon" />
          <div className="stat-content">
            <div className="stat-label">Total Activity</div>
            <div className="stat-value">25k</div>
            <div className="stat-change positive">+ 9.3%</div>
          </div>
        </div>
      </div>

      {/* Recent Errors */}
      <div className="section-card">
        <h2 className="section-title">Recent Errors</h2>
        <div className="error-list">
          <div className="error-item">
            <img src={warningLogo} alt="Warning" className="error-icon" />
            <div className="error-content">
              <div className="error-title">Rate Limit Exceeded - 429 Too Many Requests</div>
              <div className="error-meta">POST /api/Episodes • Jan 18, 4:15 PM</div>
            </div>
          </div>

          <div className="error-item">
            <img src={warningLogo} alt="Warning" className="error-icon" />
            <div className="error-content">
              <div className="error-title">Failed To Publish - Invalid Access Token</div>
              <div className="error-meta">Instagram Post • Jan 18, 3:45 PM</div>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Posts */}
      <div className="section-card">
        <h2 className="section-title">Pending Posts</h2>
        <div className="pending-list">
          <div className="pending-item">
            <img src={pendingLogo} alt="Pending" className="pending-icon" />
            <div className="pending-content">
              <div className="pending-title">New Episode Out Now! 🎧 Listen To Our Latest...</div>
              <div className="pending-meta">Instagram • Jan 18, 7:30 PM</div>
            </div>
          </div>

          <div className="pending-item">
            <img src={pendingLogo} alt="Pending" className="pending-icon" />
            <div className="pending-content">
              <div className="pending-title">Join Us Live Tomorrow For A Special Q&A Session With Our Listeners!</div>
              <div className="pending-meta">Facebook • Jan 18, 2:30 PM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

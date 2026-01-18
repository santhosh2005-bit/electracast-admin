import React, { useState } from "react";
import "./Users.css";

// Import logos
import verifyUserLogo from "../assets/images/verify_user_logo.png";
import userLogo from "../assets/images/user_logo.png";
import listenerLogo from "../assets/images/listener_logo.png";
import podcasterLogo from "../assets/images/podcaster_logo.png";

export default function Users() {
  const [activeTab, setActiveTab] = useState("listeners");
  const [openMenuId, setOpenMenuId] = useState(null);

  // Mock data for Listeners
  const listeners = [
    {
      id: 1,
      name: "Sarah Mitchell",
      handle: "@Sarahpodcasts",
      avatar: "https://ui-avatars.com/api/?name=Sarah+Mitchell&background=random",
      shows: 40,
      plays: 11540,
      status: "Active",
      type: "listener"
    },
    {
      id: 2,
      name: "Emma Chen",
      handle: "@Emmastories",
      avatar: "https://ui-avatars.com/api/?name=Emma+Chen&background=random",
      shows: 20,
      plays: 10540,
      status: "Active",
      type: "listener"
    },
    {
      id: 3,
      name: "James Rodriguez",
      handle: "@Jamestalks",
      avatar: "https://ui-avatars.com/api/?name=James+Rodriguez&background=random",
      shows: 120,
      plays: 210540,
      status: "Suspended",
      type: "listener"
    },
  ];

  // Mock data for Podcasters
  const podcasters = [
    {
      id: 101,
      name: "Sarah Mitchell",
      email: "Sarah.J@Email.Com",
      location: "United States",
      lastActive: "2 hours ago",
      avatar: "https://ui-avatars.com/api/?name=Sarah+Mitchell&background=random",
      following: 40,
      playlists: 8,
      joinedDate: "Jan 15, 2024",
      status: "Active",
      type: "podcaster"
    },
    {
      id: 102,
      name: "Emma Chen",
      email: "Sarah.J@Email.Com",
      location: "United States",
      lastActive: "2 hours ago",
      avatar: "https://ui-avatars.com/api/?name=Emma+Chen&background=random",
      following: 40,
      playlists: 8,
      joinedDate: "Jan 15, 2024",
      status: "Active",
      type: "podcaster"
    },
    {
      id: 103,
      name: "James Rodriguez",
      email: "Sarah.J@Email.Com",
      location: "United States",
      lastActive: "2 hours ago",
      avatar: "https://ui-avatars.com/api/?name=James+Rodriguez&background=random",
      following: 40,
      playlists: 8,
      joinedDate: "Jan 15, 2024",
      status: "Suspended",
      type: "podcaster"
    },
  ];

  const currentUsers = activeTab === "listeners" ? listeners : podcasters;

  const handleMenuClick = (id) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  return (
    <div className="users-container">
      {/* Header */}
      <div className="users-header">
        <h1>User Management</h1>
        <p className="users-subtitle">View And Manage Platform Users</p>
      </div>

      {/* Stats Section */}
      <div className="users-stats-grid">
        <div className="users-stat-card">
          <div className="users-stat-icon-wrapper">
            <img src={userLogo} alt="Recent Signups" className="users-stat-icon" />
          </div>
          <div className="users-stat-info">
            <h3>Recent Signups</h3>
            <div style={{ display: "flex", alignItems: "center" }}>
              <span className="users-stat-value">145</span>
              <span className="users-stat-change positive">+ 1.5%</span>
            </div>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon-wrapper">
            <img src={verifyUserLogo} alt="Verified Users" className="users-stat-icon" />
          </div>
          <div className="users-stat-info">
            <h3>Verified Users</h3>
            <div style={{ display: "flex", alignItems: "center" }}>
              <span className="users-stat-value">2,089</span>
              <span className="users-stat-change positive">+ 1.5%</span>
            </div>
          </div>
        </div>
      </div>

      {/* User Type Toggle */}
      <div className="user-type-toggle">
        <button
          className={`toggle-btn ${activeTab === "listeners" ? "active" : ""}`}
          onClick={() => setActiveTab("listeners")}
        >
          <img src={listenerLogo} alt="Listeners" />
          Listeners
        </button>
        <button
          className={`toggle-btn ${activeTab === "podcasters" ? "active" : ""}`}
          onClick={() => setActiveTab("podcasters")}
        >
          <img src={podcasterLogo} alt="Podcasters" />
          Podcasters
        </button>
      </div>

      {/* Search and Filters */}
      <div className="filters-bar">
        <input
          type="text"
          placeholder={`Search ${activeTab === "listeners" ? "Listeners" : "Podcasters"}...`}
          className="search-input"
        />
        <select className="filter-select">
          <option>All Status</option>
          <option>Active</option>
          <option>Blocked</option>
        </select>
        <select className="filter-select">
          <option>Verified</option>
          <option>Unverified</option>
        </select>
      </div>

      {/* Users List */}
      <div className="users-list">
        {currentUsers.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-info-left">
              <img src={user.avatar} alt={user.name} className="user-avatar" />
              <div className="user-details">
                <h4>{user.name}</h4>

                {/* Specific Layout based on Active Tab */}
                {activeTab === "listeners" ? (
                  <>
                    <div className="user-handle">{user.handle}</div>
                    <div className="user-stats listener-stats">
                      <div className="stat-item">
                        <span>{user.shows}</span> Shows
                      </div>
                      <div className="stat-item">
                        Plays : <span>{user.plays.toLocaleString()}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="user-email">{user.email}</div>
                    <div className="user-meta-row">
                      <span className="meta-item location">📍 {user.location}</span>
                      <span className="meta-item time">🕒 {user.lastActive}</span>
                    </div>
                    <div className="podcaster-stats">
                      Following : <span>{user.following}</span> | Playlists : <span>{user.playlists}</span>
                    </div>
                    <div className="joined-date">
                      📅 Joined {user.joinedDate}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="user-actions">
              <span className="status-badge" style={{
                background: user.status === 'Active' ? 'var(--accent-primary)' : '#ff4d4d',
                color: user.status === 'Active' ? 'var(--bg-primary)' : 'white'
              }}>
                {user.status}
              </span>

              <div style={{ position: 'relative' }}>
                <button
                  className="more-options-btn"
                  onClick={() => handleMenuClick(user.id)}
                >
                  &#8942; {/* Vertical Ellipsis */}
                </button>

                {openMenuId === user.id && (
                  <div className="context-menu">
                    <button>Suspend User</button>
                    <button>Block User</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

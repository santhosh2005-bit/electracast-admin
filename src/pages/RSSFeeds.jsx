import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RSSFeeds.css";

export default function RSSFeeds() {
  const navigate = useNavigate();
  const [selectedPodcast, setSelectedPodcast] = useState(null);

  const podcasts = [
    {
      id: 1,
      name: "Tech Talk Daily",
      url: "https://TechTalk.Com/Feed.Xml",
      status: "Success",
      lastFetch: "2024-01-15 - 14:00",
      episodes: 256,
      errors: 0
    },
    {
      id: 2,
      name: "Comedy Hour",
      url: "https://ComedyHour.Fm/Rss",
      status: "Success",
      lastFetch: "2024-01-15 - 13:45",
      episodes: 189,
      errors: 0
    },
    {
      id: 3,
      name: "Business Insights",
      url: "https://BizInsights.Com/Rss.Xml",
      status: "Failed",
      lastFetch: "2024-01-15 - 12:30",
      episodes: 0,
      errors: 3
    },
    {
      id: 4,
      name: "Business Insights",
      url: "https://BizInsights.Com/Rss.Xml",
      status: "Failed",
      lastFetch: "2024-01-15 - 11:00",
      episodes: 0,
      errors: 2
    },
    {
      id: 5,
      name: "Comedy Hour",
      url: "https://ComedyHour.Fm/Rss",
      status: "Success",
      lastFetch: "2024-01-15 - 10:30",
      episodes: 189,
      errors: 0
    }
  ];

  const handlePodcastClick = (podcast) => {
    setSelectedPodcast(selectedPodcast?.id === podcast.id ? null : podcast);
  };

  return (
    <div className="rss-container fade-in">
      {/* Header */}
      <header className="rss-header">
        <h1>RSS / Podcast Monitoring</h1>
        <p className="rss-subtitle">Monitor RSS Feed Status And Ingestion</p>
      </header>

      {/* Stats Grid */}
      <div className="rss-stats-grid">
        <div className="rss-stat-card">
          <div className="rss-stat-icon rss-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <circle cx="6.18" cy="17.82" r="2.18"></circle>
              <path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83c0-8.59-6.97-15.56-15.56-15.56zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9z"></path>
            </svg>
          </div>
          <div className="rss-stat-info">
            <div className="rss-stat-label">Total Feeds</div>
            <div className="rss-stat-value">8,923</div>
            <div className="rss-stat-change positive">+1.5%</div>
          </div>
        </div>

        <div className="rss-stat-card">
          <div className="rss-stat-icon success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <div className="rss-stat-info">
            <div className="rss-stat-label">Successful</div>
            <div className="rss-stat-value">8,000</div>
            <div className="rss-stat-change positive">+6.5%</div>
          </div>
        </div>

        <div className="rss-stat-card">
          <div className="rss-stat-icon import-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </div>
          <div className="rss-stat-info">
            <div className="rss-stat-label">Episodes Imported</div>
            <div className="rss-stat-value">22,789</div>
            <div className="rss-stat-change positive">+3.2%</div>
          </div>
        </div>

        <div className="rss-stat-card">
          <div className="rss-stat-icon error-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <div className="rss-stat-info">
            <div className="rss-stat-label">Errors</div>
            <div className="rss-stat-value">253</div>
            <div className="rss-stat-change negative">-7.1%</div>
          </div>
        </div>
      </div>

      {/* Podcasts List */}
      <div className="podcasts-section">
        <div className="section-header-row">
          <h2>Podcasts</h2>
          <h2>Status</h2>
        </div>

        <div className="podcasts-list">
          {podcasts.map((podcast) => (
            <div key={podcast.id} className="podcast-item-wrapper">
              <div
                className={`podcast-item ${selectedPodcast?.id === podcast.id ? 'active' : ''}`}
                onClick={() => handlePodcastClick(podcast)}
              >
                <div className="podcast-info">
                  <div className="podcast-name">{podcast.name}</div>
                  <div className="podcast-url">{podcast.url}</div>
                </div>
                <div className="podcast-status-section">
                  <span className={`status-badge ${podcast.status.toLowerCase()}`}>
                    {podcast.status}
                  </span>
                  <button className="podcast-menu-btn">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="12" cy="5" r="2"></circle>
                      <circle cx="12" cy="12" r="2"></circle>
                      <circle cx="12" cy="19" r="2"></circle>
                    </svg>
                  </button>
                </div>
              </div>

              {selectedPodcast?.id === podcast.id && (
                <div className="podcast-details-panel fade-in">
                  <div className="detail-header">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="detail-icon">
                      <circle cx="6.18" cy="17.82" r="2.18"></circle>
                      <path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83c0-8.59-6.97-15.56-15.56-15.56zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9z"></path>
                    </svg>
                    <h3>{podcast.name}</h3>
                    <button className="refresh-btn">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="23 4 23 10 17 10"></polyline>
                        <polyline points="1 20 1 14 7 14"></polyline>
                        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                      </svg>
                    </button>
                  </div>
                  <div className="detail-content">
                    <div className="detail-item">
                      <span className="detail-label">Feed URL:</span>
                      <span className="detail-value">{podcast.url}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Last Fetch:</span>
                      <span className="detail-value">{podcast.lastFetch}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Episodes:</span>
                      <span className="detail-value">{podcast.episodes}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Errors:</span>
                      <span className="detail-value">{podcast.errors}</span>
                    </div>
                  </div>
                  <button className={`detail-status-btn ${podcast.status.toLowerCase()}`}>
                    {podcast.status}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

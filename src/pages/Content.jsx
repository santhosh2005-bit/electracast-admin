import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Content.css";

// Import logos
import likesLogo from "../assets/images/likes.png";
import bookmarksLogo from "../assets/images/bookmark.png";
import postsLogo from "../assets/images/total_posts.png";
import engagementLogo from "../assets/images/engagement.png";

export default function Content() {
    const navigate = useNavigate();
    const [activeView, setActiveView] = useState("recent"); // "recent" or "engagement"

    return (
        <div className="content-container fade-in">
            {/* Header */}
            <header className="content-header">
                <h1>Content & Feed Oversight</h1>
                <p className="content-subtitle">Monitor Global Feed Activity And Engagement Patterns</p>
            </header>

            {/* Stats Grid */}
            <div className="content-stats-grid">
                <div className="content-stat-card">
                    <img src={likesLogo} alt="Likes" className="content-stat-icon" />
                    <div className="content-stat-info">
                        <div className="content-stat-label">Total Likes</div>
                        <div className="content-stat-value">83,432</div>
                        <div className="content-stat-change positive">+3.2%</div>
                    </div>
                </div>

                <div className="content-stat-card">
                    <img src={bookmarksLogo} alt="Bookmarks" className="content-stat-icon" />
                    <div className="content-stat-info">
                        <div className="content-stat-label">Bookmarks</div>
                        <div className="content-stat-value">12,341</div>
                        <div className="content-stat-change positive">+5.1%</div>
                    </div>
                </div>

                <div className="content-stat-card">
                    <img src={postsLogo} alt="Posts" className="content-stat-icon" />
                    <div className="content-stat-info">
                        <div className="content-stat-label">Total Posts</div>
                        <div className="content-stat-value">4,523</div>
                        <div className="content-stat-change positive">+3.2%</div>
                    </div>
                </div>

                <div className="content-stat-card">
                    <img src={engagementLogo} alt="Engagement" className="content-stat-icon" />
                    <div className="content-stat-info">
                        <div className="content-stat-label">Engagement</div>
                        <div className="content-stat-value">4.2%</div>
                        <div className="content-stat-change positive">+0.8%</div>
                    </div>
                </div>
            </div>

            {/* Toggle Tabs */}
            <div className="content-toggle-tabs">
                <button
                    className={`content-tab ${activeView === "recent" ? "active" : ""}`}
                    onClick={() => setActiveView("recent")}
                >
                    Recent Activity
                </button>
                <button
                    className={`content-tab ${activeView === "engagement" ? "active" : ""}`}
                    onClick={() => setActiveView("engagement")}
                >
                    Engagement
                </button>
            </div>

            {/* Content Views */}
            {activeView === "recent" ? (
                <div className="recent-activity-section">
                    <div className="activity-item">
                        <div className="activity-icon heart">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                        <div className="activity-details">
                            <div className="activity-text">
                                <strong>Sarah Johnson</strong> Liked Tech Talks Episode 45
                            </div>
                            <div className="activity-time">2 Min Ago</div>
                        </div>
                    </div>

                    <div className="activity-item">
                        <div className="activity-icon follow">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                <circle cx="8.5" cy="7" r="4"></circle>
                                <line x1="20" y1="8" x2="20" y2="14"></line>
                                <line x1="23" y1="11" x2="17" y2="11"></line>
                            </svg>
                        </div>
                        <div className="activity-details">
                            <div className="activity-text">
                                <strong>Mike Chen</strong> Started Following Indie Music Hour
                            </div>
                            <div className="activity-time">5 Min Ago</div>
                        </div>
                    </div>

                    <div className="activity-item">
                        <div className="activity-icon heart">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </div>
                        <div className="activity-details">
                            <div className="activity-text">
                                <strong>Sarah Johnson</strong> Liked Tech Talks Episode 45
                            </div>
                            <div className="activity-time">7 Min Ago</div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="engagement-section">
                    <div className="engagement-metric">
                        <div className="metric-label">Peak Activity Hours</div>
                        <div className="metric-value">9 AM - 11 AM</div>
                        <div className="metric-bar">
                            <div className="metric-bar-fill" style={{ width: '75%' }}></div>
                        </div>
                    </div>

                    <div className="engagement-metric">
                        <div className="metric-label">Most Engaged Category</div>
                        <div className="metric-value">Technology</div>
                        <div className="metric-bar">
                            <div className="metric-bar-fill" style={{ width: '85%' }}></div>
                        </div>
                    </div>

                    <div className="engagement-metric">
                        <div className="metric-label">Average Session Duration</div>
                        <div className="metric-value">12 Min</div>
                        <div className="metric-bar">
                            <div className="metric-bar-fill" style={{ width: '60%' }}></div>
                        </div>
                    </div>

                    <div className="spam-section">
                        <h3>Spam/Abuse Indicators</h3>
                        <div className="spam-item">
                            <span>Spam Reports Today</span>
                            <span className="spam-value low">2 (Low)</span>
                        </div>
                        <div className="spam-item">
                            <span>Flagged Content</span>
                            <span className="spam-value">0</span>
                        </div>
                        <div className="spam-item">
                            <span>Suspicious Activity</span>
                            <span className="spam-value success">None Detected</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Publishing.css";

// Import social media logos
import instagramLogo from "../assets/images/instagram.png";
import linkedinLogo from "../assets/images/linkedin.png";
import tiktokLogo from "../assets/images/tiktok.png";
import blueskyLogo from "../assets/images/bluesky.png";
import facebookLogo from "../assets/images/facebook.png";
import twitterLogo from "../assets/images/twitter.png";

export default function Publishing() {
    const navigate = useNavigate();
    const [selectedPost, setSelectedPost] = useState(null);

    const posts = [
        {
            id: 1,
            content: "Join Us Live Tomorrow For A Special Q&A Session With...",
            channel: "Instagram",
            status: "Published",
            user: "Sarah Johnson",
            scheduledDate: "Jan 15, 7:30 PM",
            statusDetails: null
        },
        {
            id: 2,
            content: "Weekend Vibes With Our Music Picks Playlist",
            channel: "Instagram",
            status: "Published",
            user: "Mike Chen",
            scheduledDate: "Jan 14, 5:00 PM",
            statusDetails: null
        },
        {
            id: 3,
            content: "Behind The Scenes Of Recording Our 100th Episode",
            channel: "Facebook",
            status: "Failed",
            user: "Sarah Johnson",
            scheduledDate: "Jan 15, 7:30 PM",
            statusDetails: "(Video Format Not Supported)"
        },
        {
            id: 4,
            content: "Breaking News Coverage In Today's Episode - Don't...",
            channel: "Tik Tok",
            status: "Pending",
            user: "Alex Rivera",
            scheduledDate: "Jan 16, 9:00 AM",
            statusDetails: null
        }
    ];

    const handlePostClick = (post) => {
        setSelectedPost(selectedPost?.id === post.id ? null : post);
    };

    return (
        <div className="publishing-container fade-in">
            {/* Header */}
            <header className="publishing-header">
                <h1>Publishing & Social API</h1>
                <p className="publishing-subtitle">Monitor Social Media Posts And Publishing Queue</p>
            </header>

            {/* Stats Grid */}
            <div className="publishing-stats-grid">
                <div className="publishing-stat-card">
                    <div className="publishing-stat-icon instagram">
                        <img src={instagramLogo} alt="Instagram" />
                    </div>
                    <div className="publishing-stat-info">
                        <div className="publishing-stat-value">402</div>
                        <div className="publishing-stat-label">Instagram</div>
                    </div>
                </div>

                <div className="publishing-stat-card">
                    <div className="publishing-stat-icon linkedin">
                        <img src={linkedinLogo} alt="LinkedIn" />
                    </div>
                    <div className="publishing-stat-info">
                        <div className="publishing-stat-value">42</div>
                        <div className="publishing-stat-label">LinkedIn</div>
                    </div>
                </div>

                <div className="publishing-stat-card">
                    <div className="publishing-stat-icon tiktok">
                        <img src={tiktokLogo} alt="TikTok" />
                    </div>
                    <div className="publishing-stat-info">
                        <div className="publishing-stat-value">32</div>
                        <div className="publishing-stat-label">Tik Tok</div>
                    </div>
                </div>

                <div className="publishing-stat-card">
                    <div className="publishing-stat-icon bluesky">
                        <img src={blueskyLogo} alt="Bluesky" />
                    </div>
                    <div className="publishing-stat-info">
                        <div className="publishing-stat-value">40</div>
                        <div className="publishing-stat-label">Bluesky</div>
                    </div>
                </div>

                <div className="publishing-stat-card">
                    <div className="publishing-stat-icon facebook">
                        <img src={facebookLogo} alt="Facebook" />
                    </div>
                    <div className="publishing-stat-info">
                        <div className="publishing-stat-value">140</div>
                        <div className="publishing-stat-label">Facebook</div>
                    </div>
                </div>

                <div className="publishing-stat-card">
                    <div className="publishing-stat-icon twitter">
                        <img src={twitterLogo} alt="Twitter" />
                    </div>
                    <div className="publishing-stat-info">
                        <div className="publishing-stat-value">170</div>
                        <div className="publishing-stat-label">X (Twitter)</div>
                    </div>
                </div>
            </div>

            {/* Posts List */}
            <div className="posts-section">
                <div className="posts-header-row">
                    <h2>Content</h2>
                    <h2>Channel</h2>
                    <h2>Status</h2>
                </div>

                <div className="posts-list">
                    {posts.map((post) => (
                        <div key={post.id} className="post-item-wrapper">
                            <div
                                className={`post-item ${selectedPost?.id === post.id ? 'active' : ''}`}
                                onClick={() => handlePostClick(post)}
                            >
                                <div className="post-content">
                                    {post.content}
                                </div>
                                <div className="post-channel">
                                    {post.channel}
                                </div>
                                <div className="post-status-section">
                                    <span className={`post-status-badge ${post.status.toLowerCase()}`}>
                                        {post.status}
                                    </span>
                                    <button className="post-menu-btn">
                                        <svg viewBox="0 0 24 24" fill="currentColor">
                                            <circle cx="12" cy="5" r="2"></circle>
                                            <circle cx="12" cy="12" r="2"></circle>
                                            <circle cx="12" cy="19" r="2"></circle>
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {selectedPost?.id === post.id && (
                                <div className="post-details-panel fade-in">
                                    <div className="post-detail-item">
                                        <span className="post-detail-label">User:</span>
                                        <span className="post-detail-value">{post.user}</span>
                                    </div>
                                    <div className="post-detail-item">
                                        <span className="post-detail-label">Scheduled:</span>
                                        <span className="post-detail-value">{post.scheduledDate}</span>
                                    </div>
                                    <div className="post-detail-item">
                                        <span className="post-detail-label">Channel:</span>
                                        <span className="post-detail-value">{post.channel}</span>
                                    </div>
                                    <div className="post-detail-item">
                                        <span className="post-detail-label">Status:</span>
                                        <span className={`post-detail-status ${post.status.toLowerCase()}`}>
                                            {post.status}
                                            {post.statusDetails && (
                                                <span className="status-details">{post.statusDetails}</span>
                                            )}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

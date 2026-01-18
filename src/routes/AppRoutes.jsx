import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "../layout/AdminLayout";

import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import RSSFeeds from "../pages/RSSFeeds";
import SystemLogs from "../pages/SystemLogs";
import Profile from "../pages/Profile";
import EditProfile from "../pages/EditProfile";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import ResetPassword from "../pages/ResetPassword";
import VerifyOTP from "../pages/VerifyOTP";
import Content from "../pages/Content";
import Publishing from "../pages/Publishing";
import AuditTrail from "../pages/AuditTrail";
import Notifications from "../pages/Notifications";
import ReportsAnalytics from "../pages/ReportsAnalytics";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route element={<AdminLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/rss-feeds" element={<RSSFeeds />} />
          <Route path="/system-logs" element={<SystemLogs />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/content" element={<Content />} />
          <Route path="/publishing" element={<Publishing />} />
          <Route path="/audit-trail" element={<AuditTrail />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/reports" element={<ReportsAnalytics />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

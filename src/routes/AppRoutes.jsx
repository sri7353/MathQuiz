import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Auth/Login";
import Signup from "../pages/Auth/Signup";
import Dashboard from "../pages/Dashboard/Dashboard";
import Profile from "../pages/Profile";
import LeaderboardPage from "../pages/LeaderboardPage";
import Analytics from "../pages/Analytics";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Redirect old dashboard to math quiz by default */}
        <Route path="/dashboard" element={<Navigate to="/quiz/math" />} />
        
        {/* Dynamic route: matches /quiz/math, /quiz/physics, etc. */}
        <Route path="/quiz/:subject" element={<Dashboard />} />
        
        <Route path="/profile" element={<Profile />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/analytics" element={<Analytics />} />
        
      </Routes>
    </BrowserRouter>
  );
}
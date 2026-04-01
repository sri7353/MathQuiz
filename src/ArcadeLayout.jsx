import React, { useState } from "react";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Profile from "./pages/Profile.jsx";
import Leaderboard from "./components/Leaderboard/Leaderboard.jsx";
import Analytics from "./pages/Analytics.jsx";

export default function ArcadeLayout({ user, onLogout }) {
  const [activeScreen, setActiveScreen] = useState('math');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const missionItems = [
    { id: 'math', label: 'MATH BLASTER' },
    { id: 'physics', label: 'PHYSICS PROTOCOL' },
    { id: 'chemistry', label: 'CHEMISTRY CORE' },
    { id: 'gk', label: 'GENERAL KNOWLEDGE' },
  ];

  const systemItems = [
    { id: 'profile', label: 'PLAYER 1' },
    { id: 'leaderboard', label: 'HIGH SCORES' },
    { id: 'analytics', label: 'STATS' },
  ];

  const renderScreen = () => {
    switch (activeScreen) {
      case 'profile': return <Profile />;
      case 'leaderboard': return <Leaderboard />;
      case 'analytics': return <Analytics />;
      default: return <Dashboard activeMission={activeScreen} />;
    }
  };

  const handleNavClick = (id) => {
    setActiveScreen(id);
    setIsSidebarOpen(false);
  };

  return (
    <div className="arcade-cabinet-layout w-screen h-screen overflow-hidden bg-[#0a0a0c]">
      
      {/* Menu Button */}
      <button 
        className="arcade-menu-btn"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? '✖ CLOSE' : '☰ MENU'}
      </button>

      {/* Sidebar */}
      <nav className={`arcade-sidebar ${isSidebarOpen ? 'drawer-open' : 'drawer-closed'}`}>
        <div className="sidebar-header mt-12 px-4 flex-shrink-0">
          <h1 className="text-glitter-cyan neon-title text-center text-xl">MATH<br/>BLASTER</h1>
          <div className="separator-line mt-4"></div>
        </div>

        <ul className="nav-list flex-1 overflow-y-auto flex flex-col gap-1 mt-2 pb-4 px-2 custom-scrollbar">
          <li className="text-gray-500 text-xs px-4 mb-1">MISSIONS</li>
          {missionItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-btn w-full text-left px-6 py-2 ${activeScreen === item.id ? 'is-active text-arcade-yellow' : 'text-gray-400'}`}
                onClick={() => handleNavClick(item.id)}
              >
                {activeScreen === item.id && <span className="active-cursor">█ </span>}
                {item.label}
              </button>
            </li>
          ))}

          <li className="text-gray-500 text-xs px-4 mb-1 mt-4">SYSTEM</li>
          {systemItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-btn w-full text-left px-6 py-2 ${activeScreen === item.id ? 'is-active text-arcade-yellow' : 'text-gray-400'}`}
                onClick={() => handleNavClick(item.id)}
              >
                {activeScreen === item.id && <span className="active-cursor">█ </span>}
                {item.label}
              </button>
            </li>
          ))}

          {/* Logout Button */}
          <li className="mt-auto pt-6 px-4">
            <button
              onClick={onLogout}
              className="nav-btn w-full text-left px-6 py-2 text-arcade-red hover:text-red-400"
            >
              LOGOUT
            </button>
          </li>
        </ul>
      </nav>

      {/* Main Screen */}
      <main className="arcade-main-screen">
        {renderScreen()}
      </main>
    </div>
  );
}
// import React, { useState } from "react";
// import Auth from "./pages/Auth/Login"; 
// import Dashboard from "./pages/Dashboard/Dashboard.jsx";
// import Profile from "./pages/Profile.jsx";
// import Leaderboard from "./components/Leaderboard/Leaderboard.jsx";
// import Analytics from "./pages/Analytics.jsx";
// import "./index.css";

// export default function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   return (
//     <>
//       <div className="crt-overlay"></div>
//       {!isAuthenticated ? (
//         <Auth onLogin={() => setIsAuthenticated(true)} /> 
//       ) : (
//         <ArcadeLayout />
//       )}
//     </>
//   );
// }

// function ArcadeLayout() {
//   const [activeScreen, setActiveScreen] = useState('math');
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const missionItems = [
//     { id: 'math', label: 'MATH BLASTER' },
//     { id: 'physics', label: 'PHYSICS PROTOCOL' },
//     { id: 'chemistry', label: 'CHEMISTRY CORE' },
//     { id: 'gk', label: 'GENERAL KNOWLEDGE' },
//   ];

//   const systemItems = [
//     { id: 'profile', label: 'PLAYER 1' },
//     { id: 'leaderboard', label: 'HIGH SCORES' },
//     { id: 'analytics', label: 'STATS' }, 
//   ];

//   const renderScreen = () => {
//     switch (activeScreen) {
//       case 'profile': return <Profile />;
//       case 'leaderboard': return <Leaderboard />;
//       case 'analytics': return <Analytics />;
//       default: return <Dashboard activeMission={activeScreen} />;
//     }
//   };

//   const handleNavClick = (id) => {
//     setActiveScreen(id);
//     setIsSidebarOpen(false); // Slams drawer shut on click
//   };

//   return (
//     <div className="arcade-cabinet-layout w-screen h-screen overflow-hidden bg-[#0a0a0c]">
      
//       {/* PURE CSS TOGGLE BUTTON */}
//       <button 
//         className="arcade-menu-btn"
//         onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//       >
//         {isSidebarOpen ? '✖ CLOSE' : '☰ MENU'}
//       </button>

//       {/* PURE CSS DRAWER */}
//       <nav className={`arcade-sidebar ${isSidebarOpen ? 'drawer-open' : 'drawer-closed'}`}>
        
//         {/* Reduced top margin to save space */}
//         <div className="sidebar-header mt-12 px-4 flex-shrink-0">
//           <h1 className="text-glitter-cyan neon-title text-center text-xl">MATH<br/>BLASTER</h1>
//           <div className="separator-line mt-4"></div>
//         </div>

//         {/* Added flex-1 to force the list to stay inside the screen and scroll if needed */}
//         <ul className="nav-list flex-1 overflow-y-auto flex flex-col gap-1 mt-2 pb-4 px-2 custom-scrollbar">
//           <li className="text-gray-500 text-xs px-4 mb-1">MISSIONS</li>
//           {missionItems.map((item) => (
//             <li key={item.id}>
//               {/* Reduced py-3 to py-2 to make the buttons slightly more compact */}
//               <button
//                 className={`nav-btn w-full text-left px-6 py-2 ${activeScreen === item.id ? 'is-active text-arcade-yellow' : 'text-gray-400'}`}
//                 onClick={() => handleNavClick(item.id)}
//               >
//                 {activeScreen === item.id && <span className="active-cursor">█ </span>}
//                 {item.label}
//               </button>
//             </li>
//           ))}

//           <li className="text-gray-500 text-xs px-4 mb-1 mt-4">SYSTEM</li>
//           {systemItems.map((item) => (
//             <li key={item.id}>
//               <button
//                 className={`nav-btn w-full text-left px-6 py-2 ${activeScreen === item.id ? 'is-active text-arcade-yellow' : 'text-gray-400'}`}
//                 onClick={() => handleNavClick(item.id)}
//               >
//                 {activeScreen === item.id && <span className="active-cursor">█ </span>}
//                 {item.label}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </nav>

//       {/* FULL WIDTH MAIN SCREEN */}
//       <main className="arcade-main-screen">
//         {renderScreen()}
//       </main>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { supabase } from "./services/supabaseClient";
import Auth from "./pages/Auth/Login"; 
import ArcadeLayout from "./ArcadeLayout";   // We'll create this below
import "./index.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check current session on app load
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes (login, logout, etc.)
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (loading) {
    return (
      <div className="terminal-wrapper flex items-center justify-center">
        <div className="text-arcade-cyan text-xl">BOOTING ARCADE SYSTEM...</div>
      </div>
    );
  }

  return (
    <>
      <div className="crt-overlay"></div>
      
      {!user ? (
        <Auth />
      ) : (
        <ArcadeLayout user={user} onLogout={handleLogout} />
      )}
    </>
  );
}
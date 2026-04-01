// import { useState } from "react";
// import Sidebar from "../components/Layout/Sidebar";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   CartesianGrid,
// } from "recharts";

// export default function Analytics() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   // Mock data for Scores by Subject
//   const subjectData = [
//     { subject: "Math", score: 120, accuracy: 85 },
//     { subject: "Physics", score: 45, accuracy: 60 },
//     { subject: "Chemistry", score: 80, accuracy: 75 },
//     { subject: "GK", score: 150, accuracy: 92 },
//   ];

//   // Mock data for Progress Over Time
//   const timelineData = [
//     { day: "Mon", totalScore: 20 },
//     { day: "Tue", totalScore: 45 },
//     { day: "Wed", totalScore: 80 },
//     { day: "Thu", totalScore: 110 },
//     { day: "Fri", totalScore: 160 },
//     { day: "Sat", totalScore: 250 },
//     { day: "Sun", totalScore: 395 },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">
//       {/* Navbar */}
//       <div className="flex items-center justify-between mb-8">
//         <button onClick={() => setMenuOpen(true)} className="text-2xl hover:text-blue-400 transition">
//           ☰
//         </button>
//         <h1 className="text-2xl font-bold tracking-wide">📊 Performance Analytics</h1>
//         <div className="w-8"></div> {/* Spacer for centering */}
//       </div>

//       <Sidebar isOpen={menuOpen} setIsOpen={setMenuOpen} />

//       <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
//         {/* Top Stat Cards */}
//         <div className="col-span-1 lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
//           <StatCard title="Total Score" value="395" color="text-green-400" />
//           <StatCard title="Highest Streak" value="12 🔥" color="text-orange-400" />
//           <StatCard title="Best Subject" value="GK" color="text-blue-400" />
//           <StatCard title="Avg Accuracy" value="78%" color="text-purple-400" />
//         </div>

//         {/* Chart 1: Subject Performance (Bar Chart) */}
//         <div className="bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-700">
//           <h2 className="text-xl font-semibold mb-6 text-gray-300">Scores by Subject</h2>
//           <div className="h-64">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={subjectData}>
//                 <XAxis dataKey="subject" stroke="#9ca3af" />
//                 <YAxis stroke="#9ca3af" />
//                 <Tooltip 
//                   cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
//                   contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
//                 />
//                 <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Chart 2: Score Timeline (Line Chart) */}
//         <div className="bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-700">
//           <h2 className="text-xl font-semibold mb-6 text-gray-300">Weekly Progress</h2>
//           <div className="h-64">
//             <ResponsiveContainer width="100%" height="100%">
//               <LineChart data={timelineData}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
//                 <XAxis dataKey="day" stroke="#9ca3af" />
//                 <YAxis stroke="#9ca3af" />
//                 <Tooltip 
//                   contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
//                 />
//                 <Line 
//                   type="monotone" 
//                   dataKey="totalScore" 
//                   stroke="#10b981" 
//                   strokeWidth={3} 
//                   dot={{ fill: '#10b981', r: 4 }} 
//                   activeDot={{ r: 8 }} 
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// // Simple reusable component for the top stats
// function StatCard({ title, value, color }) {
//   return (
//     <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-700 flex flex-col items-center justify-center text-center">
//       <p className="text-gray-400 text-sm mb-1">{title}</p>
//       <p className={`text-2xl font-bold ${color}`}>{value}</p>
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import Sidebar from "../components/Layout/Sidebar";
// import { supabase } from "../services/supabaseClient";
// import {
//   BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   LineChart, Line, CartesianGrid,
// } from "recharts";

// export default function Analytics() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchProfile = async () => {
//       const { data: { user } } = await supabase.auth.getUser();
//       if (user) {
//         const { data } = await supabase
//           .from("profiles")
//           .select("*")
//           .eq("id", user.id)
//           .single();
//         setProfile(data);
//       }
//       setLoading(false);
//     };
//     fetchProfile();
//   }, []);

//   if (loading) return <div className="text-white text-center mt-20">Loading Analytics...</div>;

//   // 1. Map real database data to the chart format
//   const subjectData = [
//     { subject: "Math", score: profile?.math_score || 0 },
//     { subject: "Physics", score: profile?.physics_score || 0 },
//     { subject: "Chemistry", score: profile?.chemistry_score || 0 },
//     { subject: "GK", score: profile?.gk_score || 0 },
//   ];

//   // Find their best subject dynamically
//   const bestSubject = [...subjectData].sort((a, b) => b.score - a.score)[0];

//   // Mock data for Progress Over Time (Placeholder)
//   const timelineData = [
//     { day: "Mon", totalScore: Math.max(0, (profile?.score || 0) - 100) },
//     { day: "Wed", totalScore: Math.max(0, (profile?.score || 0) - 40) },
//     { day: "Fri", totalScore: profile?.score || 0 },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">
//       <div className="flex items-center justify-between mb-8">
//         <button onClick={() => setMenuOpen(true)} className="text-2xl hover:text-blue-400 transition">☰</button>
//         <h1 className="text-2xl font-bold tracking-wide">📊 Performance Analytics</h1>
//         <div className="w-8"></div>
//       </div>

//       <Sidebar isOpen={menuOpen} setIsOpen={setMenuOpen} />

//       <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
//         {/* Real Data Stat Cards */}
//         <div className="col-span-1 lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
//           <StatCard title="Total Score" value={profile?.score || 0} color="text-green-400" />
//           <StatCard title="Best Subject" value={bestSubject.score > 0 ? bestSubject.subject : "N/A"} color="text-blue-400" />
//           <StatCard title="Math Points" value={profile?.math_score || 0} color="text-purple-400" />
//           <StatCard title="GK Points" value={profile?.gk_score || 0} color="text-orange-400" />
//         </div>

//         {/* Chart 1: Real Subject Performance */}
//         <div className="bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-700">
//           <h2 className="text-xl font-semibold mb-6 text-gray-300">Scores by Subject</h2>
//           <div className="h-64">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={subjectData}>
//                 <XAxis dataKey="subject" stroke="#9ca3af" />
//                 <YAxis stroke="#9ca3af" />
//                 <Tooltip 
//                   cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
//                   contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
//                 />
//                 <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Chart 2: Score Timeline */}
//         <div className="bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-700">
//           <h2 className="text-xl font-semibold mb-6 text-gray-300">Recent Progress (Demo)</h2>
//           <div className="h-64">
//             <ResponsiveContainer width="100%" height="100%">
//               <LineChart data={timelineData}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
//                 <XAxis dataKey="day" stroke="#9ca3af" />
//                 <YAxis stroke="#9ca3af" />
//                 <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
//                 <Line type="monotone" dataKey="totalScore" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 4 }} activeDot={{ r: 8 }} />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// function StatCard({ title, value, color }) {
//   return (
//     <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-700 flex flex-col items-center justify-center text-center">
//       <p className="text-gray-400 text-sm mb-1">{title}</p>
//       <p className={`text-2xl font-bold ${color}`}>{value}</p>
//     </div>
//   );
// }

import React, { useState, useEffect } from 'react';
import { useProfile } from '../hooks/useProfile.js';
import '../index.css';

export default function Analytics() {
  const { profile, loading } = useProfile();
  const [loaded, setLoaded] = useState(false);

  // Trigger animation after data loads
  useEffect(() => {
    if (!loading && profile) {
      const timer = setTimeout(() => setLoaded(true), 300);
      return () => clearTimeout(timer);
    }
  }, [loading, profile]);

  if (loading) {
    return (
      <div className="arcade-panel flex items-center justify-center h-96">
        <p className="text-arcade-cyan text-xl">LOADING PERFORMANCE DATA...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="arcade-panel text-center">
        <p className="text-arcade-red">No profile data found. Play some missions first!</p>
      </div>
    );
  }

  // Prepare data for bars
  const subjectData = [
    { 
      label: 'MATH', 
      score: profile.math_score || 0, 
      color: '#39ff14', 
      textClass: 'text-arcade-green' 
    },
    { 
      label: 'PHYSICS', 
      score: profile.physics_score || 0, 
      color: '#00ffff', 
      textClass: 'text-arcade-cyan' 
    },
    { 
      label: 'CHEMISTRY', 
      score: profile.chemistry_score || 0, 
      color: '#ff00ff', 
      textClass: 'text-arcade-magenta' 
    },
    { 
      label: 'GK', 
      score: profile.gk_score || 0, 
      color: '#ffff00', 
      textClass: 'text-arcade-yellow' 
    },
  ];

  const totalScore = profile.score || 0;
  const bestSubject = [...subjectData].sort((a, b) => b.score - a.score)[0];

  return (
    <div className="arcade-panel w-full max-w-4xl mx-auto h-full flex flex-col">
      <div className="flex justify-between items-end mb-8 border-b-4 border-gray-800 pb-4">
        <h1 className="text-glitter-cyan text-2xl m-0">PERFORMANCE METRICS</h1>
        <div className="text-right">
          <p className="text-gray-500 text-xs mb-1">GLOBAL TOTAL</p>
          <p className="text-arcade-yellow text-3xl font-bold">{totalScore.toLocaleString()}</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 flex-1">
        
        {/* LEFT: Subject Breakdown */}
        <div className="flex-1 flex flex-col justify-center gap-6">
          {subjectData.map((stat, index) => (
            <div 
              key={index} 
              className="flex justify-between items-center bg-[#0a0a0c] p-5 border border-gray-800 shadow-[4px_4px_0_#111]"
            >
              <span className={`text-lg font-medium ${stat.textClass}`}>
                ▶ {stat.label}
              </span>
              <span className="text-white text-2xl font-bold">
                {stat.score}
              </span>
            </div>
          ))}
        </div>

        {/* RIGHT: Retro Vertical Bar Chart */}
        <div className="flex-1 flex items-end justify-around bg-[#050505] p-8 border-2 border-gray-800 shadow-inner min-h-[320px] relative">
          
          {/* Background grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none p-8 opacity-20">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-full border-t border-dashed border-white"></div>
            ))}
          </div>

          {/* The Bars */}
          {subjectData.map((stat, index) => (
            <div key={index} className="flex flex-col items-center h-full justify-end z-10 w-16">
              {/* Score above bar */}
              <span 
                className={`mb-3 text-sm font-bold transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
                style={{ color: stat.color }}
              >
                {stat.score}
              </span>
              
              {/* Bar Container */}
              <div className="w-full bg-gray-900 border-2 border-gray-700 relative overflow-hidden flex items-end h-64">
                <div 
                  className="w-full transition-all duration-1000 ease-out"
                  style={{ 
                    height: loaded ? `${Math.min((stat.score / 100) * 100, 100)}%` : '0%',
                    backgroundColor: stat.color,
                    boxShadow: `0 0 20px ${stat.color}`
                  }}
                >
                  {/* LED-like lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(transparent_3px,_rgba(0,0,0,0.6)_4px)] bg-[length:100%_6px]"></div>
                </div>
              </div>
              
              {/* Label */}
              <span className="mt-4 text-xs text-gray-400 tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>

      {/* Footer Status */}
      <div className="mt-10 pt-4 border-t-2 border-gray-800 text-center">
        <p className="text-arcade-green text-sm blink-text">
          BEST SUBJECT: {bestSubject.label} — {bestSubject.score} PTS
        </p>
      </div>
    </div>
  );
}
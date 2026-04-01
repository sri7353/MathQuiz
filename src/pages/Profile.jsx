// import { useEffect, useState } from "react";
// import { supabase } from "../services/supabaseClient";

// export default function Profile() {
//   const [user, setUser] = useState(null);
//   const [profile, setProfile] = useState(null);

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     const { data } = await supabase.auth.getUser();
//     const currentUser = data?.user;

//     setUser(currentUser);

//     if (!currentUser) return;

//     const { data: profileData } = await supabase
//       .from("profiles")
//       .select("*")
//       .eq("id", currentUser.id)
//       .single();

//     setProfile(profileData);
//   };

//   return (
//     <div className="min-h-screen flex justify-center items-center bg-gray-900 text-white">
//       <div className="bg-gray-800 p-8 rounded-xl w-96 text-center">

//         <h2 className="text-2xl mb-4">👤 Profile</h2>

//         {!user ? (
//           <p>Loading...</p>
//         ) : (
//           <>
//             <p className="mb-2">📧 {user.email}</p>
//             <p className="mb-2">🧑 {profile?.username || "No username"}</p>
//             <p className="mb-4">🏆 Score: {profile?.score ?? 0}</p>

//             <div className="bg-gray-700 p-3 rounded">
//               <p>Total Solved: {profile?.score ?? 0}</p>
//             </div>
//           </>
//         )}

//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from 'react';
import { useProfile } from '../hooks/useProfile.js';
import '../index.css';

export default function Profile() {
  const { profile, loading, refetch } = useProfile();
  const [showEdit, setShowEdit] = useState(false);
  const [newUsername, setNewUsername] = useState('');

  // Update local username state when profile loads
  useEffect(() => {
    if (profile?.username) {
      setNewUsername(profile.username);
    }
  }, [profile]);

  const handleUpdateUsername = async () => {
    if (!newUsername.trim() || !profile) return;

    const { error } = await supabase
      .from('profiles')
      .update({ username: newUsername.trim() })
      .eq('id', profile.id);

    if (!error) {
      refetch();           // Refresh profile data
      setShowEdit(false);
    } else {
      alert("Failed to update username");
    }
  };

  if (loading) {
    return (
      <div className="arcade-panel flex items-center justify-center h-96">
        <p className="text-arcade-cyan text-xl">LOADING PLAYER PROFILE...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="arcade-panel text-center py-20">
        <p className="text-arcade-red">No profile found. Please log in again.</p>
      </div>
    );
  }

  const subjectScores = [
    { label: 'MATH', value: profile.math_score || 0, color: 'text-arcade-green' },
    { label: 'PHYSICS', value: profile.physics_score || 0, color: 'text-arcade-cyan' },
    { label: 'CHEMISTRY', value: profile.chemistry_score || 0, color: 'text-arcade-magenta' },
    { label: 'GENERAL KNOWLEDGE', value: profile.gk_score || 0, color: 'text-arcade-yellow' },
  ];

  return (
    <div className="arcade-panel max-w-3xl mx-auto">
      {/* Header */}
      <div className="profile-header flex items-center gap-6 mb-10 border-b-4 border-arcade-magenta pb-6">
        <div className="avatar-box text-6xl flex-shrink-0">
          👾
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <h2 className="text-glitter-cyan text-3xl m-0">
              PLAYER 1
            </h2>
            
            {showEdit ? (
              <div className="flex gap-3">
                <input
                  type="text"
                  className="arcade-input px-4 py-2 text-lg"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="Enter username"
                />
                <button 
                  onClick={handleUpdateUsername}
                  className="btn-arcade px-6 py-2 text-sm"
                >
                  SAVE
                </button>
                <button 
                  onClick={() => setShowEdit(false)}
                  className="btn-arcade px-6 py-2 text-sm bg-gray-700"
                >
                  CANCEL
                </button>
              </div>
            ) : (
              <>
                <span 
                  className="text-arcade-yellow text-2xl cursor-pointer hover:text-arcade-cyan transition-colors"
                  onClick={() => setShowEdit(true)}
                >
                  ✏️ {profile.username || 'ANONYMOUS'}
                </span>
              </>
            )}
          </div>
          <p className="text-gray-400 mt-1">JOINED {new Date(profile.created_at).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Total Score */}
      <div className="mb-10 text-center">
        <p className="text-gray-500 text-sm mb-2">TOTAL LIFETIME SCORE</p>
        <p className="text-arcade-yellow text-6xl font-bold tracking-widest">
          {profile.score?.toLocaleString() || 0}
        </p>
      </div>

      {/* Subject Scores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {subjectScores.map((subject, index) => (
          <div 
            key={index}
            className="stat-box p-6 border-2 border-gray-700 bg-[#0a0a0c] flex justify-between items-center"
          >
            <span className={`text-xl ${subject.color}`}>
              {subject.label}
            </span>
            <span className="text-4xl font-bold text-white">
              {subject.value}
            </span>
          </div>
        ))}
      </div>

      {/* Extra Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-box p-6 text-center border-2 border-arcade-cyan">
          <p className="text-xs text-gray-400 mb-1">MISSIONS CLEARED</p>
          <p className="text-3xl text-arcade-green">∞</p>
        </div>
        <div className="stat-box p-6 text-center border-2 border-arcade-cyan">
          <p className="text-xs text-gray-400 mb-1">CURRENT STREAK</p>
          <p className="text-3xl text-arcade-yellow">—</p>
        </div>
        <div className="stat-box p-6 text-center border-2 border-arcade-cyan">
          <p className="text-xs text-gray-400 mb-1">ACCURACY</p>
          <p className="text-3xl text-arcade-magenta">—</p>
        </div>
      </div>

      <div className="text-center mt-12 text-xs text-gray-500">
        KEEP BLASTING • DATA SYNCED WITH ARCADE SERVER
      </div>
    </div>
  );
}
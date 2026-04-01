// // // // // import { useState } from "react";
// // // // // import QuestionCard from "../../components/Question/QuestionCard";
// // // // // import Calculator from "../../components/Calculator/Calculator";
// // // // // import Sidebar from "../../components/Layout/Sidebar";
// // // // // import { supabase } from "../../services/supabaseClient";

// // // // // export default function Dashboard() {
// // // // //   const [score, setScore] = useState(0);
// // // // //   const [menuOpen, setMenuOpen] = useState(false);

// // // // //   const handleCorrect = async () => {
// // // // //     const user = (await supabase.auth.getUser()).data.user;

// // // // //     const newScore = score + 1;
// // // // //     setScore(newScore);

// // // // //     await supabase
// // // // //       .from("profiles")
// // // // //       .update({ score: newScore })
// // // // //       .eq("id", user.id);
// // // // //   };

// // // // //   return (
// // // // //     <div>
// // // // //       {/* ☰ MENU BUTTON */}
// // // // //       <button style={styles.menuBtn} onClick={() => setMenuOpen(true)}>
// // // // //         ☰
// // // // //       </button>

// // // // //       <Sidebar isOpen={menuOpen} setIsOpen={setMenuOpen} />

// // // // //       <h1>Math Quiz</h1>

// // // // //       <div style={styles.layout}>
// // // // //         <div style={styles.quiz}>
// // // // //           <QuestionCard onCorrect={handleCorrect} />
// // // // //           <h3>Score: {score}</h3>
// // // // //         </div>

// // // // //         <div style={styles.calc}>
// // // // //           <Calculator />
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // const styles = {
// // // // //   menuBtn: {
// // // // //     fontSize: "24px",
// // // // //     background: "none",
// // // // //     border: "none",
// // // // //     cursor: "pointer",
// // // // //   },
// // // // //   layout: {
// // // // //     display: "flex",
// // // // //     gap: "20px",
// // // // //   },
// // // // //   quiz: {
// // // // //     flex: 3,
// // // // //   },
// // // // //   calc: {
// // // // //     flex: 1,
// // // // //   },
// // // // // };

// // // // import { useState } from "react";
// // // // import QuestionCard from "../../components/Question/QuestionCard";
// // // // import Calculator from "../../components/Calculator/Calculator";
// // // // import Sidebar from "../../components/Layout/Sidebar";
// // // // import { supabase } from "../../services/supabaseClient";

// // // // export default function Dashboard() {
// // // //   const [score, setScore] = useState(0);
// // // //   const [menuOpen, setMenuOpen] = useState(false);

// // // //   const handleCorrect = async () => {
// // // //     const user = (await supabase.auth.getUser()).data.user;

// // // //     const newScore = score + 1;
// // // //     setScore(newScore);

// // // //     await supabase
// // // //       .from("profiles")
// // // //       .update({ score: newScore })
// // // //       .eq("id", user.id);
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">

// // // //       {/* Navbar */}
// // // //       <div className="flex items-center justify-between mb-6">
// // // //         <button
// // // //           onClick={() => setMenuOpen(true)}
// // // //           className="text-2xl"
// // // //         >
// // // //           ☰
// // // //         </button>

// // // //         <h1 className="text-xl font-bold">Math Quiz</h1>

// // // //         <div className="bg-green-500 px-4 py-1 rounded">
// // // //           Score: {score}
// // // //         </div>
// // // //       </div>

// // // //       <Sidebar isOpen={menuOpen} setIsOpen={setMenuOpen} />

// // // //       {/* Main Layout */}
// // // //       <div className="grid grid-cols-4 gap-6">

// // // //         {/* Quiz Area */}
// // // //         <div className="col-span-3 bg-gray-800 p-6 rounded-2xl shadow-lg">
// // // //           <QuestionCard onCorrect={handleCorrect} />
// // // //         </div>

// // // //         {/* Calculator */}
// // // //         <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
// // // //           <Calculator />
// // // //         </div>

// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }
// // // import { useState } from "react";
// // // import QuestionCard from "../../components/Question/QuestionCard";
// // // import Calculator from "../../components/Calculator/Calculator";
// // // import Sidebar from "../../components/Layout/Sidebar";
// // // import { supabase } from "../../services/supabaseClient";

// // // export default function Dashboard() {
// // //   const [score, setScore] = useState(0);
// // //   const [streak, setStreak] = useState(0);
// // //   const [menuOpen, setMenuOpen] = useState(false);

// // //   const handleCorrect = async () => {
// // //     const { data } = await supabase.auth.getUser();
// // //     const user = data?.user;

// // //     const newStreak = streak + 1;
// // //     setStreak(newStreak);

// // //     const bonus = Math.floor(newStreak / 3);
// // //     const newScore = score + 1 + bonus;

// // //     setScore(newScore);

// // //     // Safe DB update
// // //     if (user?.id) {
// // //       await supabase
// // //         .from("profiles")
// // //         .update({ score: newScore })
// // //         .eq("id", user.id);
// // //     }
// // //   };

// // //   const handleWrong = () => {
// // //     setStreak(0);
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">

// // //       {/* Navbar */}
// // //       <div className="flex items-center justify-between mb-6">
// // //         <button
// // //           onClick={() => setMenuOpen(true)}
// // //           className="text-2xl"
// // //         >
// // //           ☰
// // //         </button>

// // //         <h1 className="text-xl font-bold">Math Quiz</h1>

// // //         <div className="flex gap-3">
// // //           <div className="bg-green-500 px-4 py-1 rounded">
// // //             Score: {score}
// // //           </div>

// // //           <div className="bg-orange-500 px-4 py-1 rounded">
// // //             🔥 {streak}
// // //           </div>
// // //         </div>
// // //       </div>

// // //       <Sidebar isOpen={menuOpen} setIsOpen={setMenuOpen} />

// // //       <div className="grid grid-cols-4 gap-6">

// // //         {/* Quiz */}
// // //         <div className="col-span-3 bg-gray-800 p-6 rounded-2xl flex items-center justify-center">
// // //           <QuestionCard
// // //             onCorrect={handleCorrect}
// // //             onWrong={handleWrong}
// // //           />
// // //         </div>

// // //         {/* Calculator */}
// // //         <div className="bg-gray-800 p-6 rounded-2xl">
// // //           <Calculator />
// // //         </div>

// // //       </div>
// // //     </div>
// // //   );
// // // }
// // import { useState, useEffect } from "react";
// // import { useParams } from "react-router-dom";
// // import QuestionCard from "../../components/Question/QuestionCard";
// // import Calculator from "../../components/Calculator/Calculator";
// // import Sidebar from "../../components/Layout/Sidebar";
// // import { supabase } from "../../services/supabaseClient";

// // export default function Dashboard() {
// //   const { subject } = useParams(); // Gets 'math', 'physics', etc., from the URL
// //   const [score, setScore] = useState(0);
// //   const [streak, setStreak] = useState(0);
// //   const [menuOpen, setMenuOpen] = useState(false);

// //   // Reset streak when switching subjects
// //   useEffect(() => {
// //     setStreak(0);
// //   }, [subject]);

// //   const handleCorrect = async () => {
// //     const { data } = await supabase.auth.getUser();
// //     const user = data?.user;

// //     const newStreak = streak + 1;
// //     setStreak(newStreak);

// //     const bonus = Math.floor(newStreak / 3);
// //     const newScore = score + 1 + bonus;

// //     setScore(newScore);

// //     if (user?.id) {
// //       await supabase
// //         .from("profiles")
// //         .update({ score: newScore })
// //         .eq("id", user.id);
// //     }
// //   };

// //   const handleWrong = () => {
// //     setStreak(0);
// //   };

// //   // Format title (e.g., "physics" -> "Physics Quiz")
// //   const displayTitle = subject 
// //     ? subject.charAt(0).toUpperCase() + subject.slice(1) + " Quiz" 
// //     : "Math Quiz";

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">
// //       <div className="flex items-center justify-between mb-6">
// //         <button onClick={() => setMenuOpen(true)} className="text-2xl">
// //           ☰
// //         </button>

// //         <h1 className="text-xl font-bold">{displayTitle}</h1>

// //         <div className="flex gap-3">
// //           <div className="bg-green-500 px-4 py-1 rounded">Score: {score}</div>
// //           <div className="bg-orange-500 px-4 py-1 rounded">🔥 {streak}</div>
// //         </div>
// //       </div>

// //       <Sidebar isOpen={menuOpen} setIsOpen={setMenuOpen} />

// //       <div className="grid grid-cols-4 gap-6">
// //         <div className="col-span-3 bg-gray-800 p-6 rounded-2xl flex items-center justify-center">
// //           {/* Key forces remount when subject changes */}
// //           <QuestionCard
// //             key={subject}
// //             subject={subject || "math"}
// //             onCorrect={handleCorrect}
// //             onWrong={handleWrong}
// //           />
// //         </div>

// //         <div className="bg-gray-800 p-6 rounded-2xl">
// //           <Calculator />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import QuestionCard from "../../components/Question/QuestionCard";
// import Calculator from "../../components/Calculator/Calculator";
// import Sidebar from "../../components/Layout/Sidebar";
// import { supabase } from "../../services/supabaseClient";

// export default function Dashboard() {
//   const { subject } = useParams();
//   const currentSubject = subject || "math"; 
  
//   const [userProfile, setUserProfile] = useState(null);
//   const [sessionScore, setSessionScore] = useState(0); // Score for this current session
//   const [streak, setStreak] = useState(0);
//   const [menuOpen, setMenuOpen] = useState(false);

//   // 1. Fetch the user's lifetime profile data on load
//   useEffect(() => {
//     const fetchUserData = async () => {
//       const { data: { user } } = await supabase.auth.getUser();
//       if (user) {
//         const { data } = await supabase
//           .from("profiles")
//           .select("*")
//           .eq("id", user.id)
//           .single();
//         setUserProfile(data);
//       }
//     };
//     fetchUserData();
//   }, []);

//   // Reset streak and session score when switching subjects
//   useEffect(() => {
//     setStreak(0);
//     setSessionScore(0);
//   }, [currentSubject]);

//   const handleCorrect = async () => {
//     if (!userProfile) return;

//     const newStreak = streak + 1;
//     setStreak(newStreak);

//     // Calculate points earned for this question
//     const bonus = Math.floor(newStreak / 3);
//     const pointsEarned = 1 + bonus;

//     setSessionScore(prev => prev + pointsEarned);

//     // Calculate new lifetime scores
//     const subjectColumn = `${currentSubject}_score`;
//     const newTotalScore = (userProfile.score || 0) + pointsEarned;
//     const newSubjectScore = (userProfile[subjectColumn] || 0) + pointsEarned;

//     // Optimistically update local state so the UI feels instant
//     setUserProfile({
//       ...userProfile,
//       score: newTotalScore,
//       [subjectColumn]: newSubjectScore
//     });

//     // 2. Safe DB Update: Update total score AND the specific subject score
//     await supabase
//       .from("profiles")
//       .update({ 
//         score: newTotalScore,
//         [subjectColumn]: newSubjectScore
//       })
//       .eq("id", userProfile.id);
//   };

//   const handleWrong = () => setStreak(0);

//   const displayTitle = currentSubject.charAt(0).toUpperCase() + currentSubject.slice(1) + " Quiz";

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">
//       <div className="flex items-center justify-between mb-6">
//         <button onClick={() => setMenuOpen(true)} className="text-2xl">☰</button>
//         <h1 className="text-xl font-bold">{displayTitle}</h1>
//         <div className="flex gap-3">
//           <div className="bg-blue-600 px-4 py-1 rounded shadow-md">
//             Lifetime: {userProfile?.score || 0}
//           </div>
//           <div className="bg-green-500 px-4 py-1 rounded shadow-md">
//             Session: {sessionScore}
//           </div>
//           <div className="bg-orange-500 px-4 py-1 rounded shadow-md">
//             🔥 {streak}
//           </div>
//         </div>
//       </div>

//       <Sidebar isOpen={menuOpen} setIsOpen={setMenuOpen} />

//       <div className="grid grid-cols-4 gap-6">
//         <div className="col-span-3 bg-gray-800 p-6 rounded-2xl shadow-xl flex items-center justify-center border border-gray-700">
//           <QuestionCard
//             key={currentSubject}
//             subject={currentSubject}
//             onCorrect={handleCorrect}
//             onWrong={handleWrong}
//           />
//         </div>
//         <div>
//           <Calculator />
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from 'react';
import { useProfile } from '../../hooks/useProfile';
import Calculator from '../../components/Calculator/Calculator'; 
import QuestionCard from '../../components/Question/QuestionCard';
import '../../index.css';

import { chemistryQuestions } from '../../data/chemistryQuestions';
import { gkQuestions } from '../../data/gkQuestions';
import { physicsQuestions } from '../../data/physicsQuestions';
import { generateQuestion } from '../../utils/mathGenerator';

export default function Dashboard({ activeMission }) {
  const { profile, loading, updateScore } = useProfile();

  const [sessionScore, setSessionScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [lastQuestionId, setLastQuestionId] = useState(null);   // ← Track last question

  const getNewQuestion = () => {
    let question;
    let attempts = 0;

    do {
      switch (activeMission) {
        case 'math':
          question = generateQuestion();
          break;
        case 'physics':
          question = physicsQuestions[Math.floor(Math.random() * physicsQuestions.length)];
          break;
        case 'chemistry':
          question = chemistryQuestions[Math.floor(Math.random() * chemistryQuestions.length)];
          break;
        case 'gk':
          question = gkQuestions[Math.floor(Math.random() * gkQuestions.length)];
          break;
        default:
          question = generateQuestion();
      }
      attempts++;
    } while (
      attempts < 20 && 
      question.question === lastQuestionId   // Prevent exact same question
    );

    // Fallback: if somehow it loops too much, just take it
    return question;
  };

  // Load new question when mission changes
  useEffect(() => {
    const newQ = getNewQuestion();
    setCurrentQuestion(newQ);
    setLastQuestionId(newQ.question);   // Store question text as ID
    setSessionScore(0);
    setStreak(0);
  }, [activeMission]);

  const handleCorrect = async () => {
    const newStreak = streak + 1;
    setStreak(newStreak);

    const bonus = Math.floor(newStreak / 3);
    const pointsEarned = 100 + (bonus * 50);

    setSessionScore(prev => prev + pointsEarned);
    await updateScore(activeMission, pointsEarned);
  };

  const handleWrong = () => {
    setStreak(0);
  };

  const handleNextQuestion = () => {
    const newQ = getNewQuestion();
    setCurrentQuestion(newQ);
    setLastQuestionId(newQ.question);   // Update last question
  };

  if (loading) {
    return <div className="text-arcade-cyan text-center mt-20">LOADING PLAYER DATA...</div>;
  }

  return (
    <div className="arcade-dashboard flex flex-col lg:flex-row gap-8 items-start w-full min-h-0">
      <div className="active-mission-container flex-1 w-full min-w-0">
        <div className="flex justify-between items-end mb-6 border-b-2 border-arcade-magenta pb-2">
          <h2 className="text-glitter-magenta text-xl uppercase m-0">
            {activeMission.toUpperCase()} MISSION
          </h2>
          
          <div className="flex gap-6 text-sm">
            <div>
              <span className="text-gray-500">SESSION</span><br />
              <span className="text-arcade-yellow text-2xl font-bold">{sessionScore}</span>
            </div>
            <div>
              <span className="text-gray-500">STREAK</span><br />
              <span className={`text-2xl font-bold ${streak > 5 ? 'text-arcade-magenta' : 'text-arcade-green'}`}>
                🔥 {streak}
              </span>
            </div>
            <div>
              <span className="text-gray-500">TOTAL</span><br />
              <span className="text-arcade-cyan text-2xl font-bold">{profile?.score || 0}</span>
            </div>
          </div>
        </div>

        {currentQuestion && (
          <QuestionCard 
            questionData={currentQuestion} 
            onNext={handleNextQuestion}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
          />
        )}
      </div>

      <div className="calculator-dock w-full lg:w-80 flex-shrink-0 lg:border-l-2 border-gray-800 pt-8 lg:pt-0 lg:pl-8">
        <h2 className="text-glitter-cyan mb-6 text-center text-sm">SYSTEM GADGET</h2>
        <div className="transform scale-90 origin-top flex justify-center">
          <Calculator />
        </div>
      </div>
    </div>
  );
}
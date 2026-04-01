// // // // // import { useState } from "react";
// // // // // import { generateQuestion } from "../../utils/mathGenerator";

// // // // // export default function QuestionCard({ onCorrect }) {
// // // // //   const [q, setQ] = useState(generateQuestion());
// // // // //   const [input, setInput] = useState("");

// // // // //   const check = () => {
// // // // //     if (parseInt(input) === q.answer) {
// // // // //       onCorrect();
// // // // //     }
// // // // //     setQ(generateQuestion());
// // // // //     setInput("");
// // // // //   };

// // // // //   return (
// // // // //     <div className="text-center">
// // // // //       <h2 className="text-4xl mb-6">{q.question}</h2>

// // // // //       <input
// // // // //         className="p-3 rounded text-black w-40 text-center"
// // // // //         value={input}
// // // // //         onChange={(e) => setInput(e.target.value)}
// // // // //       />

// // // // //       <br />

// // // // //       <button
// // // // //         onClick={check}
// // // // //         className="mt-4 bg-blue-500 px-6 py-2 rounded"
// // // // //       >
// // // // //         Submit
// // // // //       </button>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // import { useState, useEffect, useRef } from "react";
// // // // import { generateQuestion } from "../../utils/mathGenerator";

// // // // export default function QuestionCard({ onCorrect }) {
// // // //   const [q, setQ] = useState(generateQuestion());
// // // //   const [input, setInput] = useState("");
// // // //   const [status, setStatus] = useState("");
// // // //   const inputRef = useRef(null);

// // // //   useEffect(() => {
// // // //     inputRef.current.focus();
// // // //   }, [q]);

// // // //   const checkAnswer = () => {
// // // //     if (!input) return;

// // // //     if (parseInt(input) === q.answer) {
// // // //       setStatus("correct");
// // // //       onCorrect();
// // // //     } else {
// // // //       setStatus("wrong");
// // // //     }

// // // //     setTimeout(() => {
// // // //       setQ(generateQuestion());
// // // //       setInput("");
// // // //       setStatus("");
// // // //     }, 1000);
// // // //   };

// // // //   const handleKey = (e) => {
// // // //     if (e.key === "Enter") {
// // // //       checkAnswer();
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="flex flex-col items-center justify-center text-center">

// // // //       {/* Difficulty Badge */}
// // // //       <span className={`mb-3 px-3 py-1 rounded text-sm ${
// // // //         q.level === "easy"
// // // //           ? "bg-green-500"
// // // //           : q.level === "medium"
// // // //           ? "bg-yellow-500"
// // // //           : "bg-red-500"
// // // //       }`}>
// // // //         {q.level?.toUpperCase()}
// // // //       </span>

// // // //       {/* Question */}
// // // //       <h2 className="text-5xl font-bold mb-6 tracking-wide">
// // // //         {q.question}
// // // //       </h2>

// // // //       {/* Input */}
// // // //       <input
// // // //         ref={inputRef}
// // // //         value={input}
// // // //         onChange={(e) => setInput(e.target.value)}
// // // //         onKeyDown={handleKey}
// // // //         placeholder="Your answer"
// // // //         className="p-3 rounded text-black text-center w-48 text-lg focus:outline-none"
// // // //       />

// // // //       {/* Button */}
// // // //       <button
// // // //         onClick={checkAnswer}
// // // //         className="mt-4 bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded"
// // // //       >
// // // //         Submit
// // // //       </button>

// // // //       {/* Feedback */}
// // // //       {status === "correct" && (
// // // //         <p className="mt-4 text-green-400 text-lg animate-pulse">
// // // //           ✅ Correct!
// // // //         </p>
// // // //       )}

// // // //       {status === "wrong" && (
// // // //         <p className="mt-4 text-red-400 text-lg">
// // // //           ❌ Answer: {q.answer}
// // // //         </p>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }
// // // import { useState, useEffect, useRef } from "react";
// // // import { generateQuestion } from "../../utils/mathGenerator";

// // // export default function QuestionCard({ onCorrect, onWrong }) {
// // //   const [q, setQ] = useState(generateQuestion());
// // //   const [input, setInput] = useState("");
// // //   const [status, setStatus] = useState("");
// // //   const [time, setTime] = useState(20);
// // //   const [locked, setLocked] = useState(false);
// // //   const inputRef = useRef(null);

// // //   // Safe focus + reset
// // //   useEffect(() => {
// // //     if (inputRef.current) {
// // //       inputRef.current.focus();
// // //     }
// // //     setTime(20);
// // //     setLocked(false);
// // //   }, [q]);

// // //   // Timer
// // //   useEffect(() => {
// // //     if (locked) return;

// // //     if (time <= 0) {
// // //       handleTimeout();
// // //       return;
// // //     }

// // //     const timer = setTimeout(() => {
// // //       setTime((t) => t - 1);
// // //     }, 1000);

// // //     return () => clearTimeout(timer);
// // //   }, [time, locked]);

// // //   const nextQuestion = () => {
// // //     setTimeout(() => {
// // //       setQ(generateQuestion());
// // //       setInput("");
// // //       setStatus("");
// // //     }, 800);
// // //   };

// // //   const handleTimeout = () => {
// // //     setLocked(true);
// // //     setStatus("timeout");

// // //     if (onWrong) onWrong(); // ✅ safe

// // //     nextQuestion();
// // //   };

// // //   const checkAnswer = () => {
// // //     if (!input || locked) return;

// // //     setLocked(true);

// // //     const userAnswer = Number(input);

// // //     if (!isNaN(userAnswer) && userAnswer === q.answer) {
// // //       setStatus("correct");
// // //       if (onCorrect) onCorrect();
// // //     } else {
// // //       setStatus("wrong");
// // //       if (onWrong) onWrong();
// // //     }

// // //     nextQuestion();
// // //   };

// // //   return (
// // //     <div className="flex flex-col items-center text-center w-full max-w-xl mx-auto">

// // //       {/* Difficulty */}
// // //       <span
// // //         className={`mb-3 px-4 py-1 rounded-full text-sm font-semibold ${
// // //           q.level === "easy"
// // //             ? "bg-green-500"
// // //             : q.level === "medium"
// // //             ? "bg-yellow-500"
// // //             : "bg-red-500"
// // //         }`}
// // //       >
// // //         {(q.level ?? "easy").toUpperCase()}
// // //       </span>

// // //       {/* Timer bar */}
// // //       <div className="w-full h-2 bg-gray-700 rounded mb-3 overflow-hidden">
// // //         <div
// // //           className="h-full bg-red-500 transition-all duration-1000"
// // //           style={{ width: `${(time / 20) * 100}%` }}
// // //         />
// // //       </div>

// // //       <p className="mb-4 text-sm text-gray-300">
// // //         ⏱ {time}s remaining
// // //       </p>

// // //       {/* Question */}
// // //       <h2 className="text-5xl font-bold mb-6">
// // //         {q.question}
// // //       </h2>

// // //       {/* Input */}
// // //       <input
// // //         ref={inputRef}
// // //         value={input}
// // //         onChange={(e) => setInput(e.target.value)}
// // //         onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
// // //         className="p-3 rounded text-black text-center w-44 text-lg"
// // //         placeholder="Answer"
// // //         disabled={locked}
// // //       />

// // //       {/* Button */}
// // //       <button
// // //         onClick={checkAnswer}
// // //         disabled={locked}
// // //         className="mt-4 bg-blue-500 px-6 py-2 rounded disabled:opacity-50"
// // //       >
// // //         Submit
// // //       </button>

// // //       {/* Feedback */}
// // //       {status === "correct" && (
// // //         <p className="mt-4 text-green-400">✅ Correct!</p>
// // //       )}
// // //       {status === "wrong" && (
// // //         <p className="mt-4 text-red-400">❌ Answer: {q.answer}</p>
// // //       )}
// // //       {status === "timeout" && (
// // //         <p className="mt-4 text-yellow-400">⏳ Time’s up! ({q.answer})</p>
// // //       )}
// // //     </div>
// // //   );
// // // }
// // import { useState, useEffect, useRef } from "react";
// // import { generateQuestion as generateMath } from "../../utils/mathGenerator";
// // import { physicsQuestions } from "../../data/physicsQuestions";
// // import { chemistryQuestions } from "../../data/chemistryQuestions";
// // import { gkQuestions } from "../../data/gkQuestions";

// // export default function QuestionCard({ subject, onCorrect, onWrong }) {
// //   // Helper function to grab a random question from the right subject array
// //   const getMCQ = (subj) => {
// //     let bank = [];
// //     if (subj === "physics") bank = physicsQuestions;
// //     else if (subj === "chemistry") bank = chemistryQuestions;
// //     else if (subj === "gk") bank = gkQuestions;

// //     if (bank.length === 0) return { question: "No questions available", options: [], answer: "", level: "easy" };
    
// //     const randomIndex = Math.floor(Math.random() * bank.length);
// //     return bank[randomIndex];
// //   };

// //   const getNewQuestion = () => {
// //     return subject === "math" ? generateMath() : getMCQ(subject);
// //   };

// //   const [q, setQ] = useState(getNewQuestion);
// //   const [input, setInput] = useState("");
// //   const [status, setStatus] = useState("");
// //   const [time, setTime] = useState(20);
// //   const [locked, setLocked] = useState(false);
// //   const inputRef = useRef(null);

// //   // Safe focus + reset
// //   useEffect(() => {
// //     if (subject === "math" && inputRef.current) {
// //       inputRef.current.focus();
// //     }
// //     setTime(20);
// //     setLocked(false);
// //     setInput("");
// //     setStatus("");
// //     setQ(getNewQuestion()); // Fetch correct question type when subject changes
// //   }, [subject]);

// //   // Timer
// //   useEffect(() => {
// //     if (locked) return;
// //     if (time <= 0) {
// //       handleTimeout();
// //       return;
// //     }
// //     const timer = setTimeout(() => {
// //       setTime((t) => t - 1);
// //     }, 1000);
// //     return () => clearTimeout(timer);
// //   }, [time, locked]);

// //   const nextQuestion = () => {
// //     setTimeout(() => {
// //       setQ(getNewQuestion());
// //       setInput("");
// //       setStatus("");
// //       setLocked(false);
// //       setTime(20);
// //       if (subject === "math" && inputRef.current) inputRef.current.focus();
// //     }, 1000); // 1 second delay to see the result
// //   };

// //   const handleTimeout = () => {
// //     setLocked(true);
// //     setStatus("timeout");
// //     if (onWrong) onWrong();
// //     nextQuestion();
// //   };

// //   // Check for Math (Typed Input)
// //   const checkMathAnswer = () => {
// //     if (!input || locked) return;
// //     setLocked(true);

// //     const userAnswer = Number(input);
// //     if (!isNaN(userAnswer) && userAnswer === q.answer) {
// //       setStatus("correct");
// //       if (onCorrect) onCorrect();
// //     } else {
// //       setStatus("wrong");
// //       if (onWrong) onWrong();
// //     }
// //     nextQuestion();
// //   };

// //   // Check for MCQ (Button Clicks)
// //   const checkMCQAnswer = (selectedOption) => {
// //     if (locked) return;
// //     setLocked(true);

// //     if (selectedOption === q.answer) {
// //       setStatus("correct");
// //       if (onCorrect) onCorrect();
// //     } else {
// //       setStatus("wrong");
// //       if (onWrong) onWrong();
// //     }
// //     nextQuestion();
// //   };

// //   return (
// //     <div className="flex flex-col items-center text-center w-full max-w-xl mx-auto">
// //       {/* Difficulty */}
// //       <span
// //         className={`mb-3 px-4 py-1 rounded-full text-sm font-semibold ${
// //           q.level === "easy" ? "bg-green-500" : q.level === "medium" ? "bg-yellow-500" : "bg-red-500"
// //         }`}
// //       >
// //         {(q.level ?? "easy").toUpperCase()}
// //       </span>

// //       {/* Timer bar */}
// //       <div className="w-full h-2 bg-gray-700 rounded mb-3 overflow-hidden">
// //         <div
// //           className="h-full bg-red-500 transition-all duration-1000"
// //           style={{ width: `${(time / 20) * 100}%` }}
// //         />
// //       </div>

// //       <p className="mb-4 text-sm text-gray-300">⏱ {time}s remaining</p>

// //       {/* Question */}
// //       <h2 className="text-3xl sm:text-4xl font-bold mb-8 min-h-[80px] flex items-center justify-center">
// //         {q.question}
// //       </h2>

// //       {/* Conditional Rendering: Math vs Multiple Choice */}
// //       {subject === "math" ? (
// //         <>
// //           <input
// //             ref={inputRef}
// //             value={input}
// //             onChange={(e) => setInput(e.target.value)}
// //             onKeyDown={(e) => e.key === "Enter" && checkMathAnswer()}
// //             className="p-3 rounded text-black text-center w-44 text-lg"
// //             placeholder="Answer"
// //             disabled={locked}
// //           />
// //           <button
// //             onClick={checkMathAnswer}
// //             disabled={locked}
// //             className="mt-4 bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded disabled:opacity-50 transition"
// //           >
// //             Submit
// //           </button>
// //         </>
// //       ) : (
// //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
// //           {q.options?.map((option, index) => {
// //             // Highlight the correct/wrong answer when locked
// //             let btnClass = "bg-gray-700 hover:bg-gray-600";
// //             if (locked) {
// //               if (option === q.answer) btnClass = "bg-green-600"; // Always show correct answer
// //               else if (status === "wrong" && input === option) btnClass = "bg-red-600"; // Optional: if we tracked what they clicked
// //             }

// //             return (
// //               <button
// //                 key={index}
// //                 onClick={() => checkMCQAnswer(option)}
// //                 disabled={locked}
// //                 className={`p-4 rounded-xl text-lg font-medium transition-colors duration-200 shadow-md ${btnClass} disabled:cursor-not-allowed`}
// //               >
// //                 {option}
// //               </button>
// //             );
// //           })}
// //         </div>
// //       )}

// //       {/* Feedback Status */}
// //       <div className="h-8 mt-6 font-bold text-lg tracking-wide">
// //         {status === "correct" && <p className="text-green-400">✅ Correct!</p>}
// //         {status === "wrong" && <p className="text-red-400">❌ Answer: {q.answer}</p>}
// //         {status === "timeout" && <p className="text-yellow-400">⏳ Time’s up! ({q.answer})</p>}
// //       </div>
// //     </div>
// //   );
// // }

// import { useState, useEffect, useRef } from "react";
// import { generateQuestion as generateMath } from "../../utils/mathGenerator";
// import { physicsQuestions } from "../../data/physicsQuestions";
// import { chemistryQuestions } from "../../data/chemistryQuestions";
// import { gkQuestions } from "../../data/gkQuestions";

// export default function QuestionCard({ subject, onCorrect, onWrong }) {
  
//   const getMCQ = (subj) => {
//     let bank = [];
//     if (subj === "physics") bank = physicsQuestions;
//     else if (subj === "chemistry") bank = chemistryQuestions;
//     else if (subj === "gk") bank = gkQuestions;

//     if (bank.length === 0) return { question: "No questions available", options: [], answer: "", level: "easy" };
    
//     const randomIndex = Math.floor(Math.random() * bank.length);
//     return bank[randomIndex];
//   };

//   const getNewQuestion = () => {
//     return subject === "math" ? generateMath() : getMCQ(subject);
//   };

//   const [q, setQ] = useState(getNewQuestion);
//   const [input, setInput] = useState("");
//   const [status, setStatus] = useState("");
//   const [time, setTime] = useState(20);
//   const [locked, setLocked] = useState(false);
//   const inputRef = useRef(null);

//   useEffect(() => {
//     if (subject === "math" && inputRef.current) {
//       inputRef.current.focus();
//     }
//     setTime(20);
//     setLocked(false);
//     setInput("");
//     setStatus("");
//     setQ(getNewQuestion());
//   }, [subject]);

//   useEffect(() => {
//     if (locked) return;
//     if (time <= 0) {
//       handleTimeout();
//       return;
//     }
//     const timer = setTimeout(() => {
//       setTime((t) => t - 1);
//     }, 1000);
//     return () => clearTimeout(timer);
//   }, [time, locked]);

//   const nextQuestion = () => {
//     setTimeout(() => {
//       setQ(getNewQuestion());
//       setInput("");
//       setStatus("");
//       setLocked(false);
//       setTime(20);
//       if (subject === "math" && inputRef.current) inputRef.current.focus();
//     }, 1000);
//   };

//   const handleTimeout = () => {
//     setLocked(true);
//     setStatus("timeout");
//     if (onWrong) onWrong();
//     nextQuestion();
//   };

//   const checkMathAnswer = () => {
//     if (!input || locked) return;
//     setLocked(true);

//     const userAnswer = Number(input);
//     if (!isNaN(userAnswer) && userAnswer === q.answer) {
//       setStatus("correct");
//       if (onCorrect) onCorrect();
//     } else {
//       setStatus("wrong");
//       if (onWrong) onWrong();
//     }
//     nextQuestion();
//   };

//   const checkMCQAnswer = (selectedOption) => {
//     if (locked) return;
//     setLocked(true);

//     if (selectedOption === q.answer) {
//       setStatus("correct");
//       if (onCorrect) onCorrect();
//     } else {
//       setStatus("wrong");
//       if (onWrong) onWrong();
//     }
//     nextQuestion();
//   };

//   return (
//     <div className="flex flex-col items-center text-center w-full max-w-xl mx-auto">
//       <span
//         className={`mb-3 px-4 py-1 rounded-full text-sm font-semibold shadow-md ${
//           q.level === "easy" ? "bg-green-500" : q.level === "medium" ? "bg-yellow-500" : "bg-red-500"
//         }`}
//       >
//         {(q.level ?? "easy").toUpperCase()}
//       </span>

//       <div className="w-full h-2 bg-gray-700 rounded-full mb-3 overflow-hidden shadow-inner">
//         <div
//           className="h-full bg-red-500 transition-all duration-1000"
//           style={{ width: `${(time / 20) * 100}%` }}
//         />
//       </div>

//       <p className="mb-4 text-sm text-gray-400 font-medium">⏱ {time}s remaining</p>

//       <h2 className="text-3xl sm:text-4xl font-bold mb-8 min-h-[80px] flex items-center justify-center tracking-wide">
//         {q.question}
//       </h2>

//       {subject === "math" ? (
//         <div className="flex flex-col items-center w-full">
//           {/* UPGRADED MATH INPUT: Bright white, large text, nice focus ring */}
//           <input
//             ref={inputRef}
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && checkMathAnswer()}
//             className="p-4 bg-white text-black font-bold border-2 border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/30 outline-none rounded-xl text-center w-56 text-2xl shadow-lg transition-all"
//             placeholder="Answer"
//             disabled={locked}
//           />
//           <button
//             onClick={checkMathAnswer}
//             disabled={locked}
//             className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg px-8 py-3 rounded-xl disabled:opacity-50 transition-all active:scale-95 shadow-md"
//           >
//             Submit
//           </button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
//           {q.options?.map((option, index) => {
//             let btnClass = "bg-gray-700 hover:bg-gray-600 text-white";
//             if (locked) {
//               if (option === q.answer) btnClass = "bg-green-500 text-white"; 
//               else if (status === "wrong" && input === option) btnClass = "bg-red-500 text-white"; 
//             }

//             return (
//               <button
//                 key={index}
//                 onClick={() => checkMCQAnswer(option)}
//                 disabled={locked}
//                 className={`p-4 rounded-xl text-lg font-medium transition-all duration-200 shadow-md active:scale-95 ${btnClass} disabled:cursor-not-allowed`}
//               >
//                 {option}
//               </button>
//             );
//           })}
//         </div>
//       )}

//       <div className="h-8 mt-6 font-bold text-xl tracking-wide">
//         {status === "correct" && <p className="text-green-400 drop-shadow-md">✅ Correct!</p>}
//         {status === "wrong" && <p className="text-red-400 drop-shadow-md">❌ Answer: {q.answer}</p>}
//         {status === "timeout" && <p className="text-yellow-400 drop-shadow-md">⏳ Time’s up! ({q.answer})</p>}
//       </div>
//     </div>
//   );
// }

// import React, { useState, useEffect } from 'react';
// import '../../index.css'; // Make sure your styles are linked!

// export default function QuestionCard({ questionData, onNext }) {
//   const [timeLeft, setTimeLeft] = useState(100); // 100% full timer
//   const [isShaking, setIsShaking] = useState(false);
//   const [floatingText, setFloatingText] = useState(null);

//   // 1. The Burning Fuse Timer
//   useEffect(() => {
//     if (timeLeft > 0) {
//       const timer = setTimeout(() => setTimeLeft(prev => prev - 1), 100);
//       return () => clearTimeout(timer);
//     }
//   }, [timeLeft]);

//   // Determine fuse color based on time left
//   const fuseColor = timeLeft > 50 ? 'var(--arcade-green)' : timeLeft > 20 ? 'var(--arcade-yellow)' : 'var(--arcade-red)';

//   // 2. The Juicy Click Handler
//   const handleAnswerClick = (e, isCorrect) => {
//     // Get exact click coordinates for the floating text
//     const rect = e.target.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;

//     if (isCorrect) {
//       // SUCCESS JUICE: Spawn floating +100 XP
//       setFloatingText({ id: Date.now(), text: '+100 XP', color: 'var(--arcade-cyan)', x, y });
      
//       // Hit Stop (Brief pause before moving on)
//       setTimeout(() => {
//         onNext(); // Move to next question
//         setFloatingText(null);
//       }, 800);

//     } else {
//       // FAIL JUICE: Screen Shake & "MISS!" text
//       setFloatingText({ id: Date.now(), text: 'MISS!', color: 'var(--arcade-red)', x, y });
//       setIsShaking(true);
      
//       // Remove shake class after 300ms
//       setTimeout(() => {
//         setIsShaking(false);
//         setFloatingText(null);
//       }, 300);
//     }
//   };

//   return (
//     // Add the "shake" class dynamically if they get it wrong
//     <div className={`question-container ${isShaking ? 'arcade-shake' : ''}`}>
      
//       {/* The Pixel Fuse */}
//       <div className="fuse-container">
//         <div 
//           className="fuse-bar" 
//           style={{ width: `${timeLeft}%`, backgroundColor: fuseColor }}
//         ></div>
//       </div>

//       <h2 className="question-text text-glitter-magenta">
//         {questionData?.question || "What is the airspeed velocity of an unladen swallow?"}
//       </h2>

//       <div className="options-grid">
//         {questionData?.options?.map((option, index) => (
//           <button 
//             key={index}
//             className="btn-arcade option-btn" 
//             onClick={(e) => handleAnswerClick(e, option === questionData.answer)}
//           >
//             {option}
//             {/* Show floating text only if this specific button was clicked and text exists */}
//             {floatingText && floatingText.clickedOption === option && (
//               <span className="floating-combat-text" style={{ left: floatingText.x, top: floatingText.y, color: floatingText.color }}>
//                 {floatingText.text}
//               </span>
//             )}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect, useRef } from 'react';
import '../../index.css';

export default function QuestionCard({ questionData, onNext, onCorrect, onWrong }) {
  const [timeLeft, setTimeLeft] = useState(100);
  const [isShaking, setIsShaking] = useState(false);
  const [floatingText, setFloatingText] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [answered, setAnswered] = useState(false);     // ← NEW: prevents multiple submits
  const inputRef = useRef(null);

  // Reset everything when a new question arrives
  useEffect(() => {
    setTimeLeft(100);
    setTextInput('');
    setAnswered(false);
    setIsShaking(false);
    setFloatingText(null);
    if (inputRef.current) inputRef.current.focus();
  }, [questionData]);

  // Timer (stops once answered)
  useEffect(() => {
    if (answered || timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 150);

    return () => clearTimeout(timer);
  }, [timeLeft, answered]);

  // Auto-skip on timeout
  useEffect(() => {
    if (timeLeft <= 0 && !answered) {
      handleTimeout();
    }
  }, [timeLeft, answered]);

  const handleTimeout = () => {
    if (onWrong) onWrong();
    setAnswered(true);
    setFloatingText({
      id: Date.now(),
      text: 'TIME OUT!',
      color: 'var(--arcade-red)',
      x: 150,
      y: 50,
      clickedOption: 'timeout'
    });
    setTimeout(() => {
      onNext();
      setFloatingText(null);
    }, 800);
  };

  const processAnswer = (isCorrect, clickX = 150, clickY = 50, optionName = null) => {
    if (answered) return;
    setAnswered(true);

    if (isCorrect) {
      if (onCorrect) onCorrect();

      setFloatingText({
        id: Date.now(),
        text: '+100 XP',
        color: 'var(--arcade-cyan)',
        x: clickX,
        y: clickY,
        clickedOption: optionName
      });

      setTimeout(() => {
        onNext();
        setFloatingText(null);
      }, 800);
    } else {
      if (onWrong) onWrong();

      setFloatingText({
        id: Date.now(),
        text: 'MISS!',
        color: 'var(--arcade-red)',
        x: clickX,
        y: clickY,
        clickedOption: optionName
      });

      setIsShaking(true);

      setTimeout(() => {
        setIsShaking(false);
        setFloatingText(null);
        onNext();           // ← THIS WAS MISSING! Now skips immediately on wrong
      }, 500); // 500ms feels snappy but you still see the MISS!
    }
  };

  // MCQ Button Click
  const handleButtonClick = (e, option) => {
    const rect = e.target.getBoundingClientRect();
    processAnswer(option === questionData.answer, e.clientX - rect.left, e.clientY - rect.top, option);
  };

  // Math Text Input Submit
  const handleTextSubmit = (e) => {
    e.preventDefault();
    const isCorrect = textInput.trim() === String(questionData.answer);
    processAnswer(isCorrect, 150, 80, 'text-input');
  };

  const fuseColor = timeLeft > 50 ? 'var(--arcade-green)' : timeLeft > 20 ? 'var(--arcade-yellow)' : 'var(--arcade-red)';

  return (
    <div className={`question-container ${isShaking ? 'arcade-shake' : ''} w-full max-w-2xl mx-auto`}>
      <div className="fuse-container">
        <div className="fuse-bar" style={{ width: `${timeLeft}%`, backgroundColor: fuseColor }}></div>
      </div>

      <h2 className="question-text text-glitter-magenta text-xl md:text-3xl text-center mb-8">
        {questionData?.question}
      </h2>

      {/* MCQ Options */}
      {questionData?.options && questionData.options.length > 0 ? (
        <div className="options-grid">
          {questionData.options.map((option, index) => (
            <button
              key={index}
              className="btn-arcade option-btn"
              onClick={(e) => handleButtonClick(e, option)}
              disabled={answered}
            >
              {option}
              {floatingText && floatingText.clickedOption === option && (
                <span
                  className="floating-combat-text"
                  style={{ left: floatingText.x, top: floatingText.y, color: floatingText.color }}
                >
                  {floatingText.text}
                </span>
              )}
            </button>
          ))}
        </div>
      ) : (
        /* Math Input */
        <form onSubmit={handleTextSubmit} className="flex flex-col gap-6 relative items-center">
          <input
            ref={inputRef}
            type="number"
            className="arcade-input text-3xl text-center py-6 w-full max-w-sm"
            placeholder="ENTER VALUE"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            disabled={answered}
          />
          <button type="submit" className="btn-arcade py-4 w-full max-w-sm" disabled={answered}>
            SUBMIT ANSWER
          </button>

          {floatingText && floatingText.clickedOption === 'text-input' && (
            <span
              className="floating-combat-text"
              style={{ left: '50%', top: '0%', color: floatingText.color }}
            >
              {floatingText.text}
            </span>
          )}
        </form>
      )}
    </div>
  );
}
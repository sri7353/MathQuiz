// // import { useState } from "react";
// // import { generateQuestion } from "../../utils/mathGenerator";

// // export default function QuestionCard({ onCorrect }) {
// //   const [q, setQ] = useState(generateQuestion());
// //   const [input, setInput] = useState("");

// //   const check = () => {
// //     if (parseInt(input) === q.answer) {
// //       onCorrect();
// //     }
// //     setQ(generateQuestion());
// //     setInput("");
// //   };

// //   return (
// //     <div className="text-center">
// //       <h2 className="text-4xl mb-6">{q.question}</h2>

// //       <input
// //         className="p-3 rounded text-black w-40 text-center"
// //         value={input}
// //         onChange={(e) => setInput(e.target.value)}
// //       />

// //       <br />

// //       <button
// //         onClick={check}
// //         className="mt-4 bg-blue-500 px-6 py-2 rounded"
// //       >
// //         Submit
// //       </button>
// //     </div>
// //   );
// // }

// import { useState, useEffect, useRef } from "react";
// import { generateQuestion } from "../../utils/mathGenerator";

// export default function QuestionCard({ onCorrect }) {
//   const [q, setQ] = useState(generateQuestion());
//   const [input, setInput] = useState("");
//   const [status, setStatus] = useState("");
//   const inputRef = useRef(null);

//   useEffect(() => {
//     inputRef.current.focus();
//   }, [q]);

//   const checkAnswer = () => {
//     if (!input) return;

//     if (parseInt(input) === q.answer) {
//       setStatus("correct");
//       onCorrect();
//     } else {
//       setStatus("wrong");
//     }

//     setTimeout(() => {
//       setQ(generateQuestion());
//       setInput("");
//       setStatus("");
//     }, 1000);
//   };

//   const handleKey = (e) => {
//     if (e.key === "Enter") {
//       checkAnswer();
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center text-center">

//       {/* Difficulty Badge */}
//       <span className={`mb-3 px-3 py-1 rounded text-sm ${
//         q.level === "easy"
//           ? "bg-green-500"
//           : q.level === "medium"
//           ? "bg-yellow-500"
//           : "bg-red-500"
//       }`}>
//         {q.level?.toUpperCase()}
//       </span>

//       {/* Question */}
//       <h2 className="text-5xl font-bold mb-6 tracking-wide">
//         {q.question}
//       </h2>

//       {/* Input */}
//       <input
//         ref={inputRef}
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         onKeyDown={handleKey}
//         placeholder="Your answer"
//         className="p-3 rounded text-black text-center w-48 text-lg focus:outline-none"
//       />

//       {/* Button */}
//       <button
//         onClick={checkAnswer}
//         className="mt-4 bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded"
//       >
//         Submit
//       </button>

//       {/* Feedback */}
//       {status === "correct" && (
//         <p className="mt-4 text-green-400 text-lg animate-pulse">
//           ✅ Correct!
//         </p>
//       )}

//       {status === "wrong" && (
//         <p className="mt-4 text-red-400 text-lg">
//           ❌ Answer: {q.answer}
//         </p>
//       )}
//     </div>
//   );
// }
import { useState, useEffect, useRef } from "react";
import { generateQuestion } from "../../utils/mathGenerator";

export default function QuestionCard({ onCorrect, onWrong }) {
  const [q, setQ] = useState(generateQuestion());
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("");
  const [time, setTime] = useState(20);
  const [locked, setLocked] = useState(false);
  const inputRef = useRef(null);

  // Safe focus + reset
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
    setTime(20);
    setLocked(false);
  }, [q]);

  // Timer
  useEffect(() => {
    if (locked) return;

    if (time <= 0) {
      handleTimeout();
      return;
    }

    const timer = setTimeout(() => {
      setTime((t) => t - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [time, locked]);

  const nextQuestion = () => {
    setTimeout(() => {
      setQ(generateQuestion());
      setInput("");
      setStatus("");
    }, 800);
  };

  const handleTimeout = () => {
    setLocked(true);
    setStatus("timeout");

    if (onWrong) onWrong(); // ✅ safe

    nextQuestion();
  };

  const checkAnswer = () => {
    if (!input || locked) return;

    setLocked(true);

    const userAnswer = Number(input);

    if (!isNaN(userAnswer) && userAnswer === q.answer) {
      setStatus("correct");
      if (onCorrect) onCorrect();
    } else {
      setStatus("wrong");
      if (onWrong) onWrong();
    }

    nextQuestion();
  };

  return (
    <div className="flex flex-col items-center text-center w-full max-w-xl mx-auto">

      {/* Difficulty */}
      <span
        className={`mb-3 px-4 py-1 rounded-full text-sm font-semibold ${
          q.level === "easy"
            ? "bg-green-500"
            : q.level === "medium"
            ? "bg-yellow-500"
            : "bg-red-500"
        }`}
      >
        {(q.level ?? "easy").toUpperCase()}
      </span>

      {/* Timer bar */}
      <div className="w-full h-2 bg-gray-700 rounded mb-3 overflow-hidden">
        <div
          className="h-full bg-red-500 transition-all duration-1000"
          style={{ width: `${(time / 20) * 100}%` }}
        />
      </div>

      <p className="mb-4 text-sm text-gray-300">
        ⏱ {time}s remaining
      </p>

      {/* Question */}
      <h2 className="text-5xl font-bold mb-6">
        {q.question}
      </h2>

      {/* Input */}
      <input
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
        className="p-3 rounded text-black text-center w-44 text-lg"
        placeholder="Answer"
        disabled={locked}
      />

      {/* Button */}
      <button
        onClick={checkAnswer}
        disabled={locked}
        className="mt-4 bg-blue-500 px-6 py-2 rounded disabled:opacity-50"
      >
        Submit
      </button>

      {/* Feedback */}
      {status === "correct" && (
        <p className="mt-4 text-green-400">✅ Correct!</p>
      )}
      {status === "wrong" && (
        <p className="mt-4 text-red-400">❌ Answer: {q.answer}</p>
      )}
      {status === "timeout" && (
        <p className="mt-4 text-yellow-400">⏳ Time’s up! ({q.answer})</p>
      )}
    </div>
  );
}
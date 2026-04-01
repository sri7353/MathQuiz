// // import { useState } from "react";

// // export default function Calculator() {
// //   const [exp, setExp] = useState("");

// //   const handleClick = (val) => {
// //     setExp(exp + val);
// //   };

// //   const clear = () => setExp("");

// //   const calculate = () => {
// //     try {
// //       setExp(eval(exp).toString());
// //     } catch {
// //       setExp("Error");
// //     }
// //   };

// //   return (
// //     <div className="bg-gray-900 p-4 rounded-xl">
// //       <h3 className="mb-2 text-white">Calculator</h3>

// //       <input
// //         className="w-full p-3 mb-3 text-black rounded text-right"
// //         value={exp}
// //         readOnly
// //       />

// //       <div className="grid grid-cols-4 gap-2">
// //         {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","C","+"].map((btn) => (
// //           <button
// //             key={btn}
// //             onClick={() =>
// //               btn === "C" ? clear() : handleClick(btn)
// //             }
// //             className="bg-gray-700 text-white p-3 rounded hover:bg-gray-600"
// //           >
// //             {btn}
// //           </button>
// //         ))}

// //         <button
// //           onClick={calculate}
// //           className="col-span-4 bg-green-500 p-3 rounded"
// //         >
// //           =
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }
// import { useState } from "react";

// export default function Calculator() {
//   const [exp, setExp] = useState("");

//   const handleClick = (val) => {
//     setExp(exp + val);
//   };

//   const clear = () => setExp("");

//   const calculate = () => {
//     try {
//       // Evaluate the expression and handle potential decimals cleanly
//       let result = eval(exp);
//       // Limit to 4 decimal places if it's a float to prevent overflow
//       if (result % 1 !== 0) result = result.toFixed(4);
//       setExp(result.toString());
//     } catch {
//       setExp("Error");
//     }
//   };

//   // Helper to color-code buttons
//   const getBtnStyle = (btn) => {
//     if (btn === "C") return "bg-red-500 hover:bg-red-600 text-white";
//     if (["/", "*", "-", "+"].includes(btn)) return "bg-blue-500 hover:bg-blue-600 text-white";
//     return "bg-gray-700 hover:bg-gray-600 text-white"; // Standard numbers
//   };

//   return (
//     <div className="bg-gray-800 p-5 rounded-2xl shadow-xl border border-gray-700">
//       <h3 className="mb-4 text-gray-300 font-semibold flex items-center gap-2">
//         <span>🧮</span> Calculator
//       </h3>

//       {/* Upgraded Screen: Dark background, bright white text, bigger font */}
//       <input
//         className="w-full p-4 mb-4 bg-gray-900 text-white text-right text-2xl font-mono rounded-xl border border-gray-600 focus:outline-none focus:border-blue-500 shadow-inner tracking-widest"
//         value={exp}
//         placeholder="0"
//         readOnly
//       />

//       <div className="grid grid-cols-4 gap-3">
//         {/* Reordered slightly for standard calculator layout */}
//         {["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "C", "0", ".", "+"].map((btn) => (
//           <button
//             key={btn}
//             onClick={() => (btn === "C" ? clear() : handleClick(btn))}
//             className={`p-4 rounded-xl text-lg font-bold transition-all active:scale-95 shadow-md ${getBtnStyle(
//               btn
//             )}`}
//           >
//             {btn}
//           </button>
//         ))}

//         <button
//           onClick={calculate}
//           className="col-span-4 bg-green-500 hover:bg-green-600 p-4 rounded-xl text-xl font-bold transition-all active:scale-95 shadow-md mt-1"
//         >
//           =
//         </button>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import '../../index.css'; // Adjust path if needed!

export default function Calculator() {
  const [display, setDisplay] = useState('0');

  // Basic calculator logic (you can replace this with your existing logic)
  const handlePress = (val) => {
    if (display === '0' && val !== '.') {
      setDisplay(val);
    } else {
      setDisplay(display + val);
    }
  };

  const calculate = () => {
    try {
      // Note: eval is used here for a quick demo, 
      // but in a real app, use a safer math parser or your existing logic!
      setDisplay(eval(display).toString()); 
    } catch (e) {
      setDisplay('ERR');
    }
  };

  const clear = () => setDisplay('0');

  return (
    <div className="retro-calculator">
      {/* The Glowing Screen */}
      <div className="calc-screen">
        {display}
      </div>

      {/* The Keypad Grid */}
      <div className="calc-keypad">
        {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+'].map((key) => (
          <button
            key={key}
            className={`btn-arcade calc-btn ${key === '=' ? 'btn-equals' : ''} ${key === 'C' ? 'btn-clear' : ''}`}
            onClick={() => {
              if (key === '=') calculate();
              else if (key === 'C') clear();
              else handlePress(key);
            }}
          >
            {key}
          </button>
        ))}
        {/* Full width clear button */}
        <button className="btn-arcade calc-btn btn-clear" onClick={clear}>CLEAR</button>
      </div>
    </div>
  );
}
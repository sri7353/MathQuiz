// import { Link } from "react-router-dom";
// import { supabase } from "../../services/supabaseClient";

// export default function Sidebar({ isOpen, setIsOpen }) {
//   const logout = async () => {
//     await supabase.auth.signOut();
//     window.location.href = "/";
//   };

//   return (
//     <>
//       {/* Overlay */}
//       {isOpen && (
//         <div
//           onClick={() => setIsOpen(false)}
//           className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
//         />
//       )}

//       {/* Sidebar */}
//       <div
//         className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white p-6 z-50 transform transition-transform duration-300
//         ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         <h2 className="text-2xl font-bold mb-6">MathApp</h2>

//         <nav className="flex flex-col gap-4">
//           <Link to="/dashboard" onClick={() => setIsOpen(false)}>
//             🏠 Quiz
//           </Link>

//           <Link to="/profile" onClick={() => setIsOpen(false)}>
//             👤 Profile
//           </Link>

//           <Link to="/leaderboard" onClick={() => setIsOpen(false)}>
//             🏆 Leaderboard
//           </Link>

//           <button
//             onClick={logout}
//             className="mt-6 bg-red-500 p-2 rounded"
//           >
//             Logout
//           </button>
//         </nav>
//       </div>
//     </>
//   );
// }
import { Link } from "react-router-dom";
import { supabase } from "../../services/supabaseClient";

export default function Sidebar({ isOpen, setIsOpen }) {
  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white p-6 z-50 transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <h2 className="text-2xl font-bold mb-6">QuizApp</h2>

        <nav className="flex flex-col gap-4">
          <Link to="/quiz/math" onClick={() => setIsOpen(false)}>🧮 Math Quiz</Link>
          <Link to="/quiz/physics" onClick={() => setIsOpen(false)}>⚛️ Physics Quiz</Link>
          <Link to="/quiz/chemistry" onClick={() => setIsOpen(false)}>🧪 Chemistry Quiz</Link>
          <Link to="/quiz/gk" onClick={() => setIsOpen(false)}>🌍 GK Quiz</Link>

          <hr className="border-gray-700 my-2" />

          <Link to="/profile" onClick={() => setIsOpen(false)}>👤 Profile</Link>
          <Link to="/leaderboard" onClick={() => setIsOpen(false)}>🏆 Leaderboard</Link>
          <Link to="/analytics" onClick={() => setIsOpen(false)}>📊 Analytics</Link>

          <button
            onClick={logout}
            className="mt-6 bg-red-500 hover:bg-red-600 p-2 rounded transition-colors"
          >
            Logout
          </button>
        </nav>
      </div>
    </>
  );
}
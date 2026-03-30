// // import { useState } from "react";
// // import QuestionCard from "../../components/Question/QuestionCard";
// // import Calculator from "../../components/Calculator/Calculator";
// // import Sidebar from "../../components/Layout/Sidebar";
// // import { supabase } from "../../services/supabaseClient";

// // export default function Dashboard() {
// //   const [score, setScore] = useState(0);
// //   const [menuOpen, setMenuOpen] = useState(false);

// //   const handleCorrect = async () => {
// //     const user = (await supabase.auth.getUser()).data.user;

// //     const newScore = score + 1;
// //     setScore(newScore);

// //     await supabase
// //       .from("profiles")
// //       .update({ score: newScore })
// //       .eq("id", user.id);
// //   };

// //   return (
// //     <div>
// //       {/* ☰ MENU BUTTON */}
// //       <button style={styles.menuBtn} onClick={() => setMenuOpen(true)}>
// //         ☰
// //       </button>

// //       <Sidebar isOpen={menuOpen} setIsOpen={setMenuOpen} />

// //       <h1>Math Quiz</h1>

// //       <div style={styles.layout}>
// //         <div style={styles.quiz}>
// //           <QuestionCard onCorrect={handleCorrect} />
// //           <h3>Score: {score}</h3>
// //         </div>

// //         <div style={styles.calc}>
// //           <Calculator />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // const styles = {
// //   menuBtn: {
// //     fontSize: "24px",
// //     background: "none",
// //     border: "none",
// //     cursor: "pointer",
// //   },
// //   layout: {
// //     display: "flex",
// //     gap: "20px",
// //   },
// //   quiz: {
// //     flex: 3,
// //   },
// //   calc: {
// //     flex: 1,
// //   },
// // };

// import { useState } from "react";
// import QuestionCard from "../../components/Question/QuestionCard";
// import Calculator from "../../components/Calculator/Calculator";
// import Sidebar from "../../components/Layout/Sidebar";
// import { supabase } from "../../services/supabaseClient";

// export default function Dashboard() {
//   const [score, setScore] = useState(0);
//   const [menuOpen, setMenuOpen] = useState(false);

//   const handleCorrect = async () => {
//     const user = (await supabase.auth.getUser()).data.user;

//     const newScore = score + 1;
//     setScore(newScore);

//     await supabase
//       .from("profiles")
//       .update({ score: newScore })
//       .eq("id", user.id);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">

//       {/* Navbar */}
//       <div className="flex items-center justify-between mb-6">
//         <button
//           onClick={() => setMenuOpen(true)}
//           className="text-2xl"
//         >
//           ☰
//         </button>

//         <h1 className="text-xl font-bold">Math Quiz</h1>

//         <div className="bg-green-500 px-4 py-1 rounded">
//           Score: {score}
//         </div>
//       </div>

//       <Sidebar isOpen={menuOpen} setIsOpen={setMenuOpen} />

//       {/* Main Layout */}
//       <div className="grid grid-cols-4 gap-6">

//         {/* Quiz Area */}
//         <div className="col-span-3 bg-gray-800 p-6 rounded-2xl shadow-lg">
//           <QuestionCard onCorrect={handleCorrect} />
//         </div>

//         {/* Calculator */}
//         <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
//           <Calculator />
//         </div>

//       </div>
//     </div>
//   );
// }
import { useState } from "react";
import QuestionCard from "../../components/Question/QuestionCard";
import Calculator from "../../components/Calculator/Calculator";
import Sidebar from "../../components/Layout/Sidebar";
import { supabase } from "../../services/supabaseClient";

export default function Dashboard() {
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCorrect = async () => {
    const { data } = await supabase.auth.getUser();
    const user = data?.user;

    const newStreak = streak + 1;
    setStreak(newStreak);

    const bonus = Math.floor(newStreak / 3);
    const newScore = score + 1 + bonus;

    setScore(newScore);

    // Safe DB update
    if (user?.id) {
      await supabase
        .from("profiles")
        .update({ score: newScore })
        .eq("id", user.id);
    }
  };

  const handleWrong = () => {
    setStreak(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">

      {/* Navbar */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setMenuOpen(true)}
          className="text-2xl"
        >
          ☰
        </button>

        <h1 className="text-xl font-bold">Math Quiz</h1>

        <div className="flex gap-3">
          <div className="bg-green-500 px-4 py-1 rounded">
            Score: {score}
          </div>

          <div className="bg-orange-500 px-4 py-1 rounded">
            🔥 {streak}
          </div>
        </div>
      </div>

      <Sidebar isOpen={menuOpen} setIsOpen={setMenuOpen} />

      <div className="grid grid-cols-4 gap-6">

        {/* Quiz */}
        <div className="col-span-3 bg-gray-800 p-6 rounded-2xl flex items-center justify-center">
          <QuestionCard
            onCorrect={handleCorrect}
            onWrong={handleWrong}
          />
        </div>

        {/* Calculator */}
        <div className="bg-gray-800 p-6 rounded-2xl">
          <Calculator />
        </div>

      </div>
    </div>
  );
}
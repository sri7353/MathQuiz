// // import { useState } from "react";
// // import { supabase } from "../../services/supabaseClient";
// // import { useNavigate, Link } from "react-router-dom";

// // export default function Login() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [loading, setLoading] = useState(false);

// //   const navigate = useNavigate();

// //   const handleLogin = async () => {
// //     if (!email || !password) {
// //       alert("Please fill all fields");
// //       return;
// //     }

// //     setLoading(true);

// //     const { error } = await supabase.auth.signInWithPassword({
// //       email,
// //       password,
// //     });

// //     setLoading(false);

// //     if (error) {
// //       alert(error.message);
// //     } else {
// //       navigate("/dashboard");
// //     }
// //   };

// //   return (
// //     <div style={styles.container}>
// //       <div style={styles.card}>
// //         <h2>Login</h2>

// //         <input
// //           style={styles.input}
// //           type="email"
// //           placeholder="Email"
// //           onChange={(e) => setEmail(e.target.value)}
// //         />

// //         <input
// //           style={styles.input}
// //           type="password"
// //           placeholder="Password"
// //           onChange={(e) => setPassword(e.target.value)}
// //         />

// //         <button style={styles.button} onClick={handleLogin}>
// //           {loading ? "Logging in..." : "Login"}
// //         </button>

// //         <p>
// //           Don't have an account?{" "}
// //           <Link to="/signup">Create Account</Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }

// // const styles = {
// //   container: {
// //     height: "100vh",
// //     display: "flex",
// //     justifyContent: "center",
// //     alignItems: "center",
// //     background: "#f5f5f5",
// //   },
// //   card: {
// //     padding: "30px",
// //     borderRadius: "10px",
// //     background: "white",
// //     boxShadow: "0 0 10px rgba(0,0,0,0.1)",
// //     width: "300px",
// //     textAlign: "center",
// //   },
// //   input: {
// //     width: "100%",
// //     padding: "10px",
// //     margin: "10px 0",
// //   },
// //   button: {
// //     width: "100%",
// //     padding: "10px",
// //     background: "#007bff",
// //     color: "white",
// //     border: "none",
// //     cursor: "pointer",
// //   },
// // };
// import React, { useState } from 'react';
// import '../../index.css'; // Make sure this path is correct for your setup!

// export default function Auth({ onLogin }) {
//   const [isLogin, setIsLogin] = useState(true);
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(`${isLogin ? 'Logging in' : 'Signing up'} with:`, email);
    
//     // THIS IS THE MAGIC LINE that tells App.jsx to let the user in!
//     if (onLogin) {
//       onLogin();
//     }
//   };

//   return (
//     <div className="terminal-wrapper">
//       <div className="terminal-box">
//         <div className="sys-boot text-arcade-green text-xs mb-6">
//           <p>SYS.BOOT sequence initiated...</p>
//           <p>LOADING KERNEL... OK</p>
//           <p>CONNECTING TO SERVER... OK</p>
//           <br/>
//         </div>

//         <h1 className="text-glitter-cyan text-center mb-2">
//           {isLogin ? 'SYSTEM LOGIN' : 'NEW PLAYER'}
//         </h1>
//         <p className="text-center text-gray-500 text-sm mb-8">
//           {isLogin ? 'AUTHENTICATION REQUIRED' : 'REGISTER TO SAVE SCORES'}
//         </p>

//         <form onSubmit={handleSubmit} className="auth-form flex flex-col gap-6">
//           <div className="input-group">
//             <label className="text-arcade-yellow text-sm mb-2 block">
//               {'>'} IDENTIFIER (EMAIL) <span className="active-cursor">█</span>
//             </label>
//             <input 
//               type="email" 
//               className="arcade-input w-full"
//               placeholder="PLAYER_1@MAIL.COM"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div className="input-group">
//             <label className="text-arcade-yellow text-sm mb-2 block">
//               {'>'} SECRET_KEY (PASS)
//             </label>
//             <input 
//               type="password" 
//               className="arcade-input w-full"
//               placeholder="••••••••"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>

//           <button type="submit" className="btn-arcade w-full mt-4 text-xl py-4">
//             {isLogin ? 'ACCESS SYSTEM' : 'CREATE RECORD'}
//           </button>
//         </form>

//         <div className="text-center mt-8">
//           <button 
//             type="button"
//             className="text-gray-400 hover:text-arcade-magenta text-xs transition-colors underline"
//             onClick={() => setIsLogin(!isLogin)}
//           >
//             {isLogin 
//               ? "NO ACCOUNT? INSERT COIN TO REGISTER" 
//               : "EXISTING USER? RETURN TO LOGIN"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { supabase } from '../../services/supabaseClient';
import '../../index.css';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        // REAL LOGIN
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
      } else {
        // REAL SIGN UP
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { username: email.split('@')[0] },
          },
        });

        if (error) throw error;
        alert("Account created! You can now log in.");
        setIsLogin(true); // Switch back to login
        setLoading(false);
        return;
      }

      // Success → tell App to show the game
      if (onLogin) onLogin();

    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="terminal-wrapper">
      <div className="terminal-box">
        <div className="sys-boot text-arcade-green text-xs mb-6">
          <p>SYS.BOOT sequence initiated...</p>
          <p>LOADING KERNEL... OK</p>
          <p>CONNECTING TO SERVER... OK</p>
          <br />
        </div>

        <h1 className="text-glitter-cyan text-center mb-2">
          {isLogin ? 'SYSTEM LOGIN' : 'NEW PLAYER REGISTRATION'}
        </h1>

        {error && <p className="text-arcade-red text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form flex flex-col gap-6">
          <div className="input-group">
            <label className="text-arcade-yellow text-sm mb-2 block">
              {'>'} IDENTIFIER (EMAIL) <span className="active-cursor">█</span>
            </label>
            <input
              type="email"
              className="arcade-input w-full"
              placeholder="PLAYER_1@MAIL.COM"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label className="text-arcade-yellow text-sm mb-2 block">
              {'>'} SECRET_KEY (PASS)
            </label>
            <input
              type="password"
              className="arcade-input w-full"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-arcade w-full mt-4 text-xl py-4"
          >
            {loading ? 'CONNECTING...' : isLogin ? 'ACCESS SYSTEM' : 'CREATE RECORD'}
          </button>
        </form>

        <div className="text-center mt-8">
          <button
            type="button"
            className="text-gray-400 hover:text-arcade-magenta text-xs transition-colors underline"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
          >
            {isLogin
              ? "NO ACCOUNT? INSERT COIN TO REGISTER"
              : "EXISTING USER? RETURN TO LOGIN"}
          </button>
        </div>
      </div>
    </div>
  );
}
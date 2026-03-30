import { useEffect, useState } from "react";
import { supabase } from "../../services/supabaseClient";

export default function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("username, score")
        .order("score", { ascending: false })
        .limit(10);

      if (error) {
        console.error("Leaderboard error:", error.message);
        setUsers([]);
      } else {
        setUsers(data || []);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center items-start pt-10">
      <div className="bg-gray-800 p-6 rounded-xl w-full max-w-xl shadow-lg">

        <h2 className="text-2xl font-bold mb-6 text-center">
          🏆 Leaderboard
        </h2>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-400">Loading...</p>
        )}

        {/* Empty */}
        {!loading && users.length === 0 && (
          <p className="text-center text-gray-400">
            No scores yet
          </p>
        )}

        {/* List */}
        {!loading && users.map((user, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-gray-700 px-4 py-2 rounded mb-2"
          >
            <span>
              #{index + 1} {user.username || "Anonymous"}
            </span>

            <span className="text-green-400 font-semibold">
              {user.score ?? 0}
            </span>
          </div>
        ))}

      </div>
    </div>
  );
}
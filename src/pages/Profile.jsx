import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const { data } = await supabase.auth.getUser();
    const currentUser = data?.user;

    setUser(currentUser);

    if (!currentUser) return;

    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", currentUser.id)
      .single();

    setProfile(profileData);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-xl w-96 text-center">

        <h2 className="text-2xl mb-4">👤 Profile</h2>

        {!user ? (
          <p>Loading...</p>
        ) : (
          <>
            <p className="mb-2">📧 {user.email}</p>
            <p className="mb-2">🧑 {profile?.username || "No username"}</p>
            <p className="mb-4">🏆 Score: {profile?.score ?? 0}</p>

            <div className="bg-gray-700 p-3 rounded">
              <p>Total Solved: {profile?.score ?? 0}</p>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
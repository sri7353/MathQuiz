import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';

export const useProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setProfile(null);
        setLoading(false);
        return;
      }

      let { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error && error.code === 'PGRST116') {
        // No profile row yet → create one (rare, but safe)
        const { data: newProfile } = await supabase
          .from('profiles')
          .insert({ id: user.id, username: user.email?.split('@')[0] || 'PLAYER' })
          .select()
          .single();
        data = newProfile;
      } else if (error) {
        console.error('Profile fetch error:', error);
      }

      setProfile(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateScore = async (subject, points) => {
  if (!profile || !points) return false;

  const subjectColumn = `${subject}_score`;
  const newTotalScore = (profile.score || 0) + points;
  const newSubjectScore = (profile[subjectColumn] || 0) + points;

  console.log(`Updating ${subject} score: +${points} points`);

  const { data, error } = await supabase
    .from('profiles')
    .update({
      score: newTotalScore,
      [subjectColumn]: newSubjectScore,
      updated_at: new Date().toISOString()
    })
    .eq('id', profile.id)
    .select();   // ← Add .select() to see what was updated

  if (error) {
    console.error("Supabase Update Error:", error);
    return false;
  }

  if (data && data.length > 0) {
    console.log("Update successful:", data[0]);
    setProfile(data[0]);   // Use returned data instead of optimistic update
  } else {
    console.warn("Update returned no data - possible RLS issue");
  }

  return true;
};
  useEffect(() => {
    fetchProfile();

    // Optional: listen for auth changes
    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      fetchProfile();
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return { profile, loading, updateScore, refetch: fetchProfile };
};
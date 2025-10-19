import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabase/config';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Register new user
  const register = async (email, password, userInfo) => {
    // Sign up user with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`
      }
    });

    if (authError) throw authError;

    const user = authData.user;

    // Create user document in Supabase database
    const userDoc = {
      id: user.id,
      user_id: userInfo.universityID,
      name: userInfo.name,
      email: email,
      department: userInfo.department,
      year: userInfo.year,
      phone: userInfo.phone,
      score: 0,
      level_1: false,
      level_2: false,
      level_3: false,
      level_4: false,
      level_5: false,
      level_score_1: 0,
      level_score_2: 0,
      level_score_3: 0,
      level_score_4: 0,
      level_score_5: 0,
      created_at: new Date().toISOString(),
      last_played: new Date().toISOString()
    };

    const { error: dbError } = await supabase
      .from('users')
      .insert([userDoc]);

    if (dbError) throw dbError;

    return user;
  };

  // Login user
  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
    return data;
  };

  // Logout user
  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  // Fetch user data from Supabase
  const fetchUserData = async (uid) => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', uid)
      .single();
    
    if (error) {
      console.error('Error fetching user data:', error);
      return null;
    }
    
    if (data) {
      // Transform Supabase data to match old Firebase structure for compatibility
      const transformedData = {
        userID: data.user_id,
        name: data.name,
        email: data.email,
        department: data.department,
        year: data.year,
        phone: data.phone,
        score: data.score,
        levels: {
          1: data.level_1,
          2: data.level_2,
          3: data.level_3,
          4: data.level_4,
          5: data.level_5
        },
        levelScores: {
          1: data.level_score_1,
          2: data.level_score_2,
          3: data.level_score_3,
          4: data.level_score_4,
          5: data.level_score_5
        },
        createdAt: data.created_at,
        lastPlayed: data.last_played
      };
      setUserData(transformedData);
      return transformedData;
    }
    return null;
  };

  // Monitor auth state
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setCurrentUser(session?.user ?? null);
      if (session?.user) {
        fetchUserData(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setCurrentUser(session?.user ?? null);
      if (session?.user) {
        await fetchUserData(session.user.id);
      } else {
        setUserData(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const value = {
    currentUser,
    userData,
    register,
    login,
    logout,
    fetchUserData,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

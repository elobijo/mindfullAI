import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { User, Session, AuthError } from '@supabase/supabase-js';

interface UserPreferences {
  id: string;
  user_id: string;
  display_name: string;
  avatar_url: string | null;
  theme: string;
  notification_enabled: boolean;
  daily_reminder_time: string;
  weekly_report_enabled: boolean;
  meditation_reminder: boolean;
  fitness_goals: {
    steps: number;
    sleep_hours: number;
    active_minutes: number;
  };
  wellness_goals: {
    mood_checkins: number;
    meditations: number;
    journal_entries: number;
  };
  onboarding_completed: boolean;
}

interface AuthState {
  user: User | null;
  session: Session | null;
  preferences: UserPreferences | null;
  loading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    session: null,
    preferences: null,
    loading: true,
    error: null,
  });

  const fetchUserPreferences = useCallback(async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching preferences:', error);
        return null;
      }

      return data as UserPreferences;
    } catch (err) {
      console.error('Error fetching preferences:', err);
      return null;
    }
  }, []);

  useEffect(() => {
    // Get initial session
    const initAuth = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) throw error;

        let preferences = null;
        if (session?.user) {
          preferences = await fetchUserPreferences(session.user.id);
        }

        setAuthState({
          user: session?.user ?? null,
          session: session,
          preferences,
          loading: false,
          error: null,
        });
      } catch (err: any) {
        setAuthState(prev => ({
          ...prev,
          loading: false,
          error: err.message,
        }));
      }
    };

    initAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        let preferences = null;
        if (session?.user) {
          preferences = await fetchUserPreferences(session.user.id);
        }

        setAuthState({
          user: session?.user ?? null,
          session: session,
          preferences,
          loading: false,
          error: null,
        });
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [fetchUserPreferences]);

  const signUp = async (email: string, password: string, fullName?: string) => {
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }));

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (error) throw error;

      return { data, error: null };
    } catch (err: any) {
      setAuthState(prev => ({ ...prev, loading: false, error: err.message }));
      return { data: null, error: err as AuthError };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }));

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      return { data, error: null };
    } catch (err: any) {
      setAuthState(prev => ({ ...prev, loading: false, error: err.message }));
      return { data: null, error: err as AuthError };
    }
  };

  const signInWithGoogle = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      });

      if (error) throw error;

      return { data, error: null };
    } catch (err: any) {
      setAuthState(prev => ({ ...prev, error: err.message }));
      return { data: null, error: err as AuthError };
    }
  };

  const signInWithApple = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'apple',
        options: {
          redirectTo: window.location.origin,
        },
      });

      if (error) throw error;

      return { data, error: null };
    } catch (err: any) {
      setAuthState(prev => ({ ...prev, error: err.message }));
      return { data: null, error: err as AuthError };
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      setAuthState({
        user: null,
        session: null,
        preferences: null,
        loading: false,
        error: null,
      });

      return { error: null };
    } catch (err: any) {
      return { error: err as AuthError };
    }
  };

  const resetPassword = async (email: string) => {
    try {
      const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;

      return { data, error: null };
    } catch (err: any) {
      return { data: null, error: err as AuthError };
    }
  };

  const updatePassword = async (newPassword: string) => {
    try {
      const { data, error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      return { data, error: null };
    } catch (err: any) {
      return { data: null, error: err as AuthError };
    }
  };

  const updatePreferences = async (updates: Partial<UserPreferences>) => {
    if (!authState.user) return { data: null, error: new Error('Not authenticated') };

    try {
      const { data, error } = await supabase
        .from('user_preferences')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('user_id', authState.user.id)
        .select()
        .single();

      if (error) throw error;

      setAuthState(prev => ({
        ...prev,
        preferences: data as UserPreferences,
      }));

      return { data, error: null };
    } catch (err: any) {
      return { data: null, error: err };
    }
  };

  const resendVerificationEmail = async () => {
    if (!authState.user?.email) return { error: new Error('No email found') };

    try {
      const { data, error } = await supabase.auth.resend({
        type: 'signup',
        email: authState.user.email,
      });

      if (error) throw error;

      return { data, error: null };
    } catch (err: any) {
      return { data: null, error: err as AuthError };
    }
  };

  return {
    ...authState,
    signUp,
    signIn,
    signInWithGoogle,
    signInWithApple,
    signOut,
    resetPassword,
    updatePassword,
    updatePreferences,
    resendVerificationEmail,
    isAuthenticated: !!authState.user,
    isEmailVerified: authState.user?.email_confirmed_at != null,
  };
};

export default useAuth;

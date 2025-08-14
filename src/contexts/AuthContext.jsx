import React, { createContext, useContext, useEffect, useState } from "react";
import authService from "../utils/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    // Initialize auth state
    const initializeAuth = async () => {
      try {
        console.log('🔐 AuthContext: Initializing authentication');
        setLoading(true);
        setAuthError(null);

        const sessionResult = await authService.getSession();

        if (
          sessionResult?.success &&
          sessionResult?.data?.session?.user &&
          isMounted
        ) {
          console.log('🔐 AuthContext: Found existing session', sessionResult.data.session.user);
          const authUser = sessionResult.data.session.user;
          setUser(authUser);

          // Fetch user profile
          console.log('🔐 AuthContext: Fetching user profile');
          const profileResult = await authService.getUserProfile(authUser.id);

          if (profileResult?.success && isMounted) {
            console.log('🔐 AuthContext: User profile loaded', profileResult.data);
            setUserProfile(profileResult.data);
          } else if (isMounted) {
            console.log('🔐 AuthContext: User profile not found, will create');
            setAuthError(profileResult?.error || "Failed to load user profile");
          }
        } else {
          console.log('🔐 AuthContext: No existing session found');
        }
      } catch (error) {
        if (isMounted) {
          console.error('🔐 AuthContext: Auth initialization error', error);
          setAuthError("Failed to initialize authentication");
        }
      } finally {
        if (isMounted) {
          console.log('🔐 AuthContext: Auth initialization complete');
          setLoading(false);
        }
      }
    };

    initializeAuth();

    // Listen for auth changes
    console.log('🔐 AuthContext: Setting up auth state change listener');
    const {
      data: { subscription },
    } = authService.onAuthStateChange(async (event, session) => {
      console.log('🔐 AuthContext: Auth state change event', event, session?.user?.id);
      
      if (!isMounted) return;

      setAuthError(null);

      if ((event === "SIGNED_IN" || event === "SIGNED_UP") && session?.user) {
        console.log('🔐 AuthContext: User signed in/up', session.user);
        setUser(session.user);

        // Fetch user profile for signed in user
        console.log('🔐 AuthContext: Fetching profile for new user');
        authService.getUserProfile(session.user.id).then((profileResult) => {
          if (profileResult?.success && isMounted) {
            console.log('🔐 AuthContext: User profile loaded for new user', profileResult.data);
            setUserProfile(profileResult.data);
          } else if (isMounted) {
            // If profile doesn't exist, try to create it manually
            console.log("🔐 AuthContext: Profile not found, attempting to create...");
            const fullName = session.user.user_metadata?.full_name || session.user.email.split('@')[0];
            authService.createUserProfile(session.user.id, session.user.email, fullName).then((createResult) => {
              if (createResult?.success && isMounted) {
                console.log('🔐 AuthContext: User profile created manually', createResult.data);
                setUserProfile(createResult.data);
              } else if (isMounted) {
                console.error('🔐 AuthContext: Failed to create user profile', createResult?.error);
                setAuthError(profileResult?.error || "Failed to load user profile");
              }
            });
          }
        });
      } else if (event === "SIGNED_OUT") {
        console.log('🔐 AuthContext: User signed out');
        setUser(null);
        setUserProfile(null);
      } else if (event === "TOKEN_REFRESHED" && session?.user) {
        console.log('🔐 AuthContext: Token refreshed', session.user);
        setUser(session.user);
      }
    });

    return () => {
      console.log('🔐 AuthContext: Cleaning up auth listener');
      isMounted = false;
      subscription?.unsubscribe?.();
    };
  }, []);

  // Sign in function
  const signIn = async (email, password) => {
    try {
      console.log('🔐 AuthContext: Starting sign in process');
      setAuthError(null);
      const result = await authService.signIn(email, password);

      if (!result?.success) {
        console.error('🔐 AuthContext: Sign in failed', result?.error);
        setAuthError(result?.error || "Login failed");
        return { success: false, error: result?.error };
      }

      console.log('🔐 AuthContext: Sign in successful');
      return { success: true, data: result.data };
    } catch (error) {
      const errorMsg = "Something went wrong during login. Please try again.";
      console.error('🔐 AuthContext: Sign in exception', error);
      setAuthError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Sign up function
  const signUp = async (email, password, userData = {}) => {
    try {
      console.log('🔐 AuthContext: Starting sign up process', userData);
      setAuthError(null);
      const result = await authService.signUp(email, password, userData);

      if (!result?.success) {
        console.error('🔐 AuthContext: Sign up failed', result?.error);
        setAuthError(result?.error || "Signup failed");
        return { success: false, error: result?.error };
      }

      console.log('🔐 AuthContext: Sign up successful');
      return { success: true, data: result.data };
    } catch (error) {
      const errorMsg = "Something went wrong during signup. Please try again.";
      console.error('🔐 AuthContext: Sign up exception', error);
      setAuthError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Sign out function
  const signOut = async () => {
    try {
      console.log('🔐 AuthContext: Starting sign out process');
      setAuthError(null);
      const result = await authService.signOut();

      if (!result?.success) {
        console.error('🔐 AuthContext: Sign out failed', result?.error);
        setAuthError(result?.error || "Logout failed");
        return { success: false, error: result?.error };
      }

      console.log('🔐 AuthContext: Sign out successful');
      return { success: true };
    } catch (error) {
      const errorMsg = "Something went wrong during logout. Please try again.";
      console.error('🔐 AuthContext: Sign out exception', error);
      setAuthError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Update profile function
  const updateProfile = async (updates) => {
    try {
      console.log('🔐 AuthContext: Starting profile update', updates);
      setAuthError(null);

      if (!user?.id) {
        const errorMsg = "User not authenticated";
        console.error('🔐 AuthContext: No user ID for profile update');
        setAuthError(errorMsg);
        return { success: false, error: errorMsg };
      }

      const result = await authService.updateUserProfile(user.id, updates);

      if (!result?.success) {
        console.error('🔐 AuthContext: Profile update failed', result?.error);
        setAuthError(result?.error || "Profile update failed");
        return { success: false, error: result?.error };
      }

      console.log('🔐 AuthContext: Profile update successful', result.data);
      setUserProfile(result.data);
      return { success: true, data: result.data };
    } catch (error) {
      const errorMsg =
        "Something went wrong updating profile. Please try again.";
      console.error('🔐 AuthContext: Profile update exception', error);
      setAuthError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Reset password function
  const resetPassword = async (email) => {
    try {
      console.log('🔐 AuthContext: Starting password reset for', email);
      setAuthError(null);
      const result = await authService.resetPassword(email);

      if (!result?.success) {
        console.error('🔐 AuthContext: Password reset failed', result?.error);
        setAuthError(result?.error || "Password reset failed");
        return { success: false, error: result?.error };
      }

      console.log('🔐 AuthContext: Password reset successful');
      return { success: true };
    } catch (error) {
      const errorMsg =
        "Something went wrong sending reset email. Please try again.";
      console.error('🔐 AuthContext: Password reset exception', error);
      setAuthError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  const value = {
    user,
    userProfile,
    loading,
    authError,
    signIn,
    signUp,
    signOut,
    updateProfile,
    resetPassword,
    clearError: () => setAuthError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
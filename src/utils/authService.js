import { supabase } from './supabaseClient';

const authService = {
  // Sign up new user
  async signUp(email, password, userData = {}) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: userData.fullName || '',
            role: 'member'
          }
        }
      });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('AuthRetryableFetchError')) {
        return {
          success: false,
          error: 'Cannot connect to authentication service. Your Supabase project may be paused or inactive. Please check your Supabase dashboard and resume your project if needed.'
        };
      }
      return { success: false, error: 'Something went wrong during signup. Please try again.' };
    }
  },

  // Sign in existing user
  async signIn(email, password) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('AuthRetryableFetchError')) {
        return {
          success: false,
          error: 'Cannot connect to authentication service. Your Supabase project may be paused or inactive. Please check your Supabase dashboard and resume your project if needed.'
        };
      }
      return { success: false, error: 'Something went wrong during login. Please try again.' };
    }
  },

  // Sign out current user
  async signOut() {
    try {
      console.log('🔐 AuthService: Starting signout');
      
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        console.error('❌ AuthService: Signout error', error);
        return { success: false, error: error.message };
      }

      console.log('✅ AuthService: Signout successful');
      return { success: true };
    } catch (error) {
      console.error('❌ AuthService: Signout exception', error);
      return { success: false, error: 'Something went wrong during logout. Please try again.' };
    }
  },

  // Get current session
  async getSession() {
    try {
      console.log('🔐 AuthService: Getting session');
      
      const { data, error } = await supabase.auth.getSession();
      
      if (error) {
        console.error('❌ AuthService: Get session error', error);
        return { success: false, error: error.message };
      }

      console.log('✅ AuthService: Session retrieved', data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ AuthService: Get session exception', error);
      return { success: false, error: 'Failed to get session.' };
    }
  },

  // Get user profile
  async getUserProfile(userId) {
    try {
      console.log('🔐 AuthService: Getting user profile for', userId);
      
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('❌ AuthService: Get user profile error', error);
        return { success: false, error: error.message };
      }

      console.log('✅ AuthService: User profile retrieved', data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ AuthService: Get user profile exception', error);
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError') ||
          error?.name === 'TypeError' && error?.message?.includes('fetch')) {
        return {
          success: false,
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted. Please visit your Supabase dashboard to check project status.'
        };
      }
      return { success: false, error: 'Failed to load user profile.' };
    }
  },

  // Update user profile
  async updateUserProfile(userId, updates) {
    try {
      console.log('🔐 AuthService: Updating user profile for', userId, updates);
      
      const { data, error } = await supabase
        .from('user_profiles')
        .update(updates)
        .eq('id', userId)
        .select()
        .single();

      if (error) {
        console.error('❌ AuthService: Update user profile error', error);
        return { success: false, error: error.message };
      }

      console.log('✅ AuthService: User profile updated', data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ AuthService: Update user profile exception', error);
      return { success: false, error: 'Failed to update profile.' };
    }
  },

  // Update user password
  async updatePassword(currentPassword, newPassword) {
    try {
      console.log('🔐 AuthService: Updating user password');
      
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) {
        console.error('❌ AuthService: Update password error', error);
        return { success: false, error: error.message };
      }

      console.log('✅ AuthService: Password updated successfully');
      return { success: true };
    } catch (error) {
      console.error('❌ AuthService: Update password exception', error);
      return { success: false, error: 'Failed to update password.' };
    }
  },

  // Update user email
  async updateEmail(newEmail) {
    try {
      console.log('🔐 AuthService: Updating user email to', newEmail);
      
      const { error } = await supabase.auth.updateUser({
        email: newEmail
      });

      if (error) {
        console.error('❌ AuthService: Update email error', error);
        return { success: false, error: error.message };
      }

      console.log('✅ AuthService: Email update initiated');
      return { success: true };
    } catch (error) {
      console.error('❌ AuthService: Update email exception', error);
      return { success: false, error: 'Failed to update email.' };
    }
  },

  // Reset password
  async resetPassword(email) {
    try {
      console.log('🔐 AuthService: Resetting password for', email);
      
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`
      });

      if (error) {
        console.error('❌ AuthService: Reset password error', error);
        return { success: false, error: error.message };
      }

      console.log('✅ AuthService: Password reset email sent');
      return { success: true };
    } catch (error) {
      console.error('❌ AuthService: Reset password exception', error);
      return { success: false, error: 'Failed to send reset email.' };
    }
  },

  // Create user profile
  async createUserProfile(userId, email, fullName) {
    try {
      console.log('🔐 AuthService: Creating user profile for', userId, email, fullName);
      
      const { data, error } = await supabase
        .from('user_profiles')
        .insert({
          id: userId,
          email: email,
          full_name: fullName,
          role: 'member'
        })
        .select()
        .single();

      if (error) {
        console.error('❌ AuthService: Create user profile error', error);
        return { success: false, error: error.message };
      }

      console.log('✅ AuthService: User profile created', data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ AuthService: Create user profile exception', error);
      return { success: false, error: 'Failed to create user profile.' };
    }
  },

  // Auth state change listener
  onAuthStateChange(callback) {
    console.log('🔐 AuthService: Setting up auth state change listener');
    return supabase.auth.onAuthStateChange(callback);
  }
};

export default authService;
import { supabase } from './supabaseClient';
import { v4 as uuidv4 } from 'uuid';

const interactionService = {
  // Create or get session ID
  getSessionId() {
    let sessionId = localStorage.getItem('sessionId');
    if (!sessionId) {
      sessionId = uuidv4();
      localStorage.setItem('sessionId', sessionId);
    }
    return sessionId;
  },

  // Record chat interaction
  async recordChatInteraction(userId, sessionId, messageContent, responseContent, modelUsed, responseTimeMs) {
    try {
      const { data, error } = await supabase
        .from('user_interactions')
        .insert({
          user_id: userId,
          session_id: sessionId,
          action: 'chat_message',
          model_used: modelUsed,
          message_content: messageContent,
          response_content: responseContent,
          response_time_ms: responseTimeMs
        });

      if (error) {
        console.log('Failed to record interaction:', error.message);
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      console.log('Error recording interaction:', error);
      return { success: false, error: 'Failed to record interaction' };
    }
  },

  // Record model selection
  async recordModelSelection(userId, sessionId, modelUsed) {
    try {
      const { data, error } = await supabase
        .from('user_interactions')
        .insert({
          user_id: userId,
          session_id: sessionId,
          action: 'model_selection',
          model_used: modelUsed
        });

      if (error) {
        console.log('Failed to record model selection:', error.message);
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      console.log('Error recording model selection:', error);
      return { success: false, error: 'Failed to record model selection' };
    }
  },

  // Create or update chat session
  async createOrUpdateSession(userId, sessionId, modelUsed) {
    try {
      // First try to update existing session
      const { data: existingSession, error: fetchError } = await supabase
        .from('chat_sessions')
        .select('*')
        .eq('session_id', sessionId)
        .single();

      if (existingSession) {
        // Update existing session
        const { data, error } = await supabase
          .from('chat_sessions')
          .update({
            total_messages: existingSession.total_messages + 1,
            last_activity: new Date().toISOString(),
            model_used: modelUsed
          })
          .eq('session_id', sessionId);

        if (error) {
          console.log('Failed to update session:', error.message);
          return { success: false, error: error.message };
        }

        return { success: true, data };
      } else {
        // Create new session
        const { data, error } = await supabase
          .from('chat_sessions')
          .insert({
            user_id: userId,
            session_id: sessionId,
            model_used: modelUsed,
            total_messages: 1
          });

        if (error) {
          console.log('Failed to create session:', error.message);
          return { success: false, error: error.message };
        }

        return { success: true, data };
      }
    } catch (error) {
      console.log('Error managing session:', error);
      return { success: false, error: 'Failed to manage session' };
    }
  },

  // Get user interactions
  async getUserInteractions(userId, limit = 50) {
    try {
      const { data, error } = await supabase
        .from('user_interactions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      return { success: false, error: 'Failed to fetch interactions' };
    }
  },

  // Get user chat sessions
  async getUserSessions(userId) {
    try {
      const { data, error } = await supabase
        .from('chat_sessions')
        .select('*')
        .eq('user_id', userId)
        .order('last_activity', { ascending: false });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      return { success: false, error: 'Failed to fetch sessions' };
    }
  }
};

export default interactionService;
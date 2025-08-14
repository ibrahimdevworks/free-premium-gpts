import { supabase } from './supabaseClient';

const contentService = {
  // Get all published content sections
  async getContentSections() {
    try {
      const { data, error } = await supabase
        .from('content_sections')
        .select('*')
        .eq('is_published', true)
        .order('order_index', { ascending: true });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError') ||
          error?.name === 'TypeError' && error?.message?.includes('fetch')) {
        return {
          success: false,
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted. Please visit your Supabase dashboard to check project status.'
        };
      }
      return { success: false, error: 'Failed to load content sections' };
    }
  },

  // Get content sections by category
  async getContentByCategory(category) {
    try {
      const { data, error } = await supabase
        .from('content_sections')
        .select('*')
        .eq('category', category)
        .eq('is_published', true)
        .order('order_index', { ascending: true });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      return { success: false, error: 'Failed to load content by category' };
    }
  },

  // Get single content section
  async getContentSection(id) {
    try {
      const { data, error } = await supabase
        .from('content_sections')
        .select('*')
        .eq('id', id)
        .eq('is_published', true)
        .single();

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      return { success: false, error: 'Failed to load content section' };
    }
  },

  // Admin functions for content management
  async createContentSection(title, content, category = 'benefits', orderIndex = 1) {
    try {
      const { data, error } = await supabase
        .from('content_sections')
        .insert({
          title,
          content,
          category,
          order_index: orderIndex,
          is_published: true
        })
        .select()
        .single();

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      return { success: false, error: 'Failed to create content section' };
    }
  },

  async updateContentSection(id, updates) {
    try {
      const { data, error } = await supabase
        .from('content_sections')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      return { success: false, error: 'Failed to update content section' };
    }
  },

  async deleteContentSection(id) {
    try {
      const { error } = await supabase
        .from('content_sections')
        .delete()
        .eq('id', id);

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to delete content section' };
    }
  }
};

export default contentService;
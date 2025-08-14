import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Debug logging for Supabase configuration
console.log('🔗 Supabase URL loaded:', supabaseUrl ? 'YES' : 'NO');
console.log('🔗 Supabase Anon Key loaded:', supabaseAnonKey ? 'YES' : 'NO');
console.log('🔗 Supabase URL value:', supabaseUrl);

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('❌ Supabase environment variables are not set. Using demo mode.');
}

export const supabase = createClient(
  supabaseUrl || 'https://demo.supabase.co',
  supabaseAnonKey || 'demo-key'
);

console.log('🔗 Supabase client created with URL:', supabaseUrl || 'demo URL');

export default supabase;
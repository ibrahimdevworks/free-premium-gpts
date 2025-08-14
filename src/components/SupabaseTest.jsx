import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';

const SupabaseTest = () => {
  const [status, setStatus] = useState('Testing connection...');
  const [userCount, setUserCount] = useState(0);
  const [contentCount, setContentCount] = useState(0);

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      // Test basic connection
      const { data, error } = await supabase.from('content_sections').select('count');
      
      if (error) {
        setStatus(`Connection failed: ${error.message}`);
        return;
      }

      setStatus('✅ Supabase connection successful!');

      // Test content sections
      const { data: contentData, error: contentError } = await supabase
        .from('content_sections')
        .select('*')
        .eq('is_published', true);

      if (!contentError && contentData) {
        setContentCount(contentData.length);
      }

      // Test user profiles (if authenticated)
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: userData, error: userError } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('id', user.id);

        if (!userError && userData) {
          setUserCount(userData.length);
        }
      }

    } catch (error) {
      setStatus(`❌ Error: ${error.message}`);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-md mx-auto mt-8">
      <h2 className="text-xl font-bold mb-4">Supabase Connection Test</h2>
      
      <div className="space-y-3">
        <div>
          <strong>Status:</strong> {status}
        </div>
        
        <div>
          <strong>Content Sections:</strong> {contentCount} found
        </div>
        
        <div>
          <strong>User Profile:</strong> {userCount} found
        </div>
      </div>

      <button 
        onClick={testConnection}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Test Again
      </button>
    </div>
  );
};

export default SupabaseTest; 
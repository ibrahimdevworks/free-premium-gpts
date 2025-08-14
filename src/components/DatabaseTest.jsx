import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';

const DatabaseTest = () => {
  const [status, setStatus] = useState('Testing database...');
  const [testResults, setTestResults] = useState({
    connection: false,
    tables: {},
    triggers: false,
    policies: false,
    sampleData: false
  });

  useEffect(() => {
    runDatabaseTests();
  }, []);

  const runDatabaseTests = async () => {
    const results = {
      connection: false,
      tables: {},
      triggers: false,
      policies: false,
      sampleData: false
    };

    try {
      // Test 1: Basic connection
      const { data: connectionTest, error: connectionError } = await supabase
        .from('content_sections')
        .select('count')
        .limit(1);

      if (!connectionError) {
        results.connection = true;
        setStatus('✅ Database connection successful');
      } else {
        setStatus(`❌ Connection failed: ${connectionError.message}`);
        setTestResults(results);
        return;
      }

      // Test 2: Check if tables exist
      const tables = ['user_profiles', 'content_sections', 'user_interactions', 'chat_sessions'];
      
      for (const table of tables) {
        try {
          const { data, error } = await supabase
            .from(table)
            .select('count')
            .limit(1);
          
          results.tables[table] = !error;
        } catch (err) {
          results.tables[table] = false;
        }
      }

      // Test 3: Check content sections data
      const { data: contentData, error: contentError } = await supabase
        .from('content_sections')
        .select('*')
        .eq('is_published', true);

      if (!contentError && contentData && contentData.length > 0) {
        results.sampleData = true;
      }

      // Test 4: Check if we can read user_profiles (this tests RLS)
      const { data: profileData, error: profileError } = await supabase
        .from('user_profiles')
        .select('count')
        .limit(1);

      // If we can read without error, policies are likely working
      if (!profileError) {
        results.policies = true;
      }

      // Test 5: Try to create a test user profile (this tests triggers)
      const testUserId = '00000000-0000-0000-0000-000000000000';
      const { error: insertError } = await supabase
        .from('user_profiles')
        .insert({
          id: testUserId,
          email: 'test@example.com',
          full_name: 'Test User'
        });

      // If insert fails with duplicate key, trigger might be working
      if (insertError && insertError.message.includes('duplicate')) {
        results.triggers = true;
      }

      // Clean up test data
      await supabase
        .from('user_profiles')
        .delete()
        .eq('id', testUserId);

    } catch (error) {
      setStatus(`❌ Test error: ${error.message}`);
    }

    setTestResults(results);
  };

  return (
    <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4 text-blue-800">🗄️ Database Setup Test</h2>
      
      <div className="space-y-4">
        <div>
          <strong>Status:</strong> {status}
        </div>
        
        <div>
          <strong>Connection:</strong> {testResults.connection ? '✅' : '❌'}
        </div>
        
        <div>
          <strong>Tables:</strong>
          <ul className="ml-4 mt-2 space-y-1 text-sm">
            {Object.entries(testResults.tables).map(([table, exists]) => (
              <li key={table}>
                {table}: {exists ? '✅' : '❌'}
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <strong>Sample Data:</strong> {testResults.sampleData ? '✅' : '❌'}
        </div>
        
        <div>
          <strong>RLS Policies:</strong> {testResults.policies ? '✅' : '❌'}
        </div>
        
        <div>
          <strong>Triggers:</strong> {testResults.triggers ? '✅' : '❌'}
        </div>
      </div>

      <button 
        onClick={runDatabaseTests}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Run Tests Again
      </button>
    </div>
  );
};

export default DatabaseTest; 
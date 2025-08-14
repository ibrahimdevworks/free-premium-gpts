import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../utils/supabaseClient';

const AuthTest = () => {
  const { user, userProfile, loading, authError, signIn, signUp, signOut } = useAuth();
  const [testResults, setTestResults] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const addResult = (test, status, details = '') => {
    setTestResults(prev => [...prev, { test, status, details, timestamp: new Date() }]);
  };

  const runAuthTests = async () => {
    setIsRunning(true);
    setTestResults([]);

    try {
      // Test 1: Environment Variables
      addResult('Environment Variables', 'running');
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      
      if (supabaseUrl && supabaseKey) {
        addResult('Environment Variables', '✅ PASS', 'Both URL and key are set');
      } else {
        addResult('Environment Variables', '❌ FAIL', 'Missing environment variables');
        return;
      }

      // Test 2: Supabase Connection
      addResult('Supabase Connection', 'running');
      const { data, error } = await supabase.from('content_sections').select('count').limit(1);
      
      if (!error) {
        addResult('Supabase Connection', '✅ PASS', 'Successfully connected to database');
      } else {
        addResult('Supabase Connection', '❌ FAIL', error.message);
        return;
      }

      // Test 3: Auth Context Loading
      addResult('Auth Context', 'running');
      if (!loading) {
        addResult('Auth Context', '✅ PASS', 'Auth context loaded successfully');
      } else {
        addResult('Auth Context', '⏳ WAITING', 'Auth context still loading');
      }

      // Test 4: Current User Status
      addResult('Current User', 'running');
      if (user) {
        addResult('Current User', '✅ PASS', `User logged in: ${user.email}`);
      } else {
        addResult('Current User', 'ℹ️ INFO', 'No user currently logged in');
      }

      // Test 5: User Profile Status
      addResult('User Profile', 'running');
      if (userProfile) {
        addResult('User Profile', '✅ PASS', `Profile loaded: ${userProfile.full_name}`);
      } else if (user) {
        addResult('User Profile', '⚠️ WARNING', 'User logged in but no profile found');
      } else {
        addResult('User Profile', 'ℹ️ INFO', 'No user profile (user not logged in)');
      }

      // Test 6: Auth Errors
      addResult('Auth Errors', 'running');
      if (authError) {
        addResult('Auth Errors', '❌ FAIL', authError);
      } else {
        addResult('Auth Errors', '✅ PASS', 'No authentication errors');
      }

      // Test 7: Database Tables
      addResult('Database Tables', 'running');
      const tables = ['user_profiles', 'content_sections', 'user_interactions', 'chat_sessions'];
      let tableErrors = [];
      
      for (const table of tables) {
        try {
          const { error } = await supabase.from(table).select('count').limit(1);
          if (error) {
            tableErrors.push(`${table}: ${error.message}`);
          }
        } catch (err) {
          tableErrors.push(`${table}: ${err.message}`);
        }
      }

      if (tableErrors.length === 0) {
        addResult('Database Tables', '✅ PASS', 'All tables accessible');
      } else {
        addResult('Database Tables', '❌ FAIL', tableErrors.join(', '));
      }

    } catch (error) {
      addResult('Test Suite', '❌ FAIL', `Test suite error: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const testSignUp = async () => {
    const testEmail = `test-${Date.now()}@example.com`;
    const testPassword = 'testpassword123';
    
    addResult('Test Sign Up', 'running');
    
    try {
      const result = await signUp(testEmail, testPassword, { fullName: 'Test User' });
      
      if (result.success) {
        addResult('Test Sign Up', '✅ PASS', `Created user: ${testEmail}`);
      } else {
        addResult('Test Sign Up', '❌ FAIL', result.error);
      }
    } catch (error) {
      addResult('Test Sign Up', '❌ FAIL', error.message);
    }
  };

  const testSignIn = async () => {
    addResult('Test Sign In', 'running');
    
    try {
      const result = await signIn('demo@freepremiumgpts.com', 'demo123');
      
      if (result.success) {
        addResult('Test Sign In', '✅ PASS', 'Successfully signed in with demo credentials');
      } else {
        addResult('Test Sign In', '❌ FAIL', result.error);
      }
    } catch (error) {
      addResult('Test Sign In', '❌ FAIL', error.message);
    }
  };

  const testSignOut = async () => {
    addResult('Test Sign Out', 'running');
    
    try {
      const result = await signOut();
      
      if (result.success) {
        addResult('Test Sign Out', '✅ PASS', 'Successfully signed out');
      } else {
        addResult('Test Sign Out', '❌ FAIL', result.error);
      }
    } catch (error) {
      addResult('Test Sign Out', '❌ FAIL', error.message);
    }
  };

  return (
    <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-800">🧪 Authentication Test Suite</h2>
      
      <div className="space-y-4">
        {/* Control Buttons */}
        <div className="flex gap-2 flex-wrap">
          <button 
            onClick={runAuthTests}
            disabled={isRunning}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {isRunning ? 'Running Tests...' : 'Run All Tests'}
          </button>
          
          <button 
            onClick={testSignUp}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Test Sign Up
          </button>
          
          <button 
            onClick={testSignIn}
            className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            Test Sign In
          </button>
          
          <button 
            onClick={testSignOut}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Test Sign Out
          </button>
        </div>

        {/* Current Status */}
        <div className="bg-white p-4 rounded border">
          <h3 className="font-semibold mb-2">Current Status:</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>Loading: {loading ? 'Yes' : 'No'}</div>
            <div>User: {user ? 'Logged In' : 'Not Logged In'}</div>
            <div>Profile: {userProfile ? 'Loaded' : 'Not Loaded'}</div>
            <div>Error: {authError || 'None'}</div>
          </div>
        </div>

        {/* Test Results */}
        <div className="bg-white p-4 rounded border">
          <h3 className="font-semibold mb-2">Test Results:</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {testResults.length === 0 ? (
              <p className="text-gray-500">No tests run yet. Click "Run All Tests" to start.</p>
            ) : (
              testResults.map((result, index) => (
                <div key={index} className="flex items-start gap-2 text-sm">
                  <span className="font-mono text-xs text-gray-500">
                    {result.timestamp.toLocaleTimeString()}
                  </span>
                  <span className={`font-semibold ${
                    result.status === '✅ PASS' ? 'text-green-600' :
                    result.status === '❌ FAIL' ? 'text-red-600' :
                    result.status === '⚠️ WARNING' ? 'text-yellow-600' :
                    result.status === '⏳ WAITING' ? 'text-blue-600' :
                    'text-gray-600'
                  }`}>
                    {result.status}
                  </span>
                  <span className="font-medium">{result.test}</span>
                  {result.details && (
                    <span className="text-gray-600">- {result.details}</span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthTest; 
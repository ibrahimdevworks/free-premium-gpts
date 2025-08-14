import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../utils/supabaseClient';

const AuthDebug = () => {
  const { user, userProfile, loading, authError } = useAuth();
  const [debugInfo, setDebugInfo] = useState({
    supabaseConnected: false,
    authEnabled: false,
    tablesExist: false,
    userCount: 0,
    profileCount: 0
  });

  useEffect(() => {
    checkSystemStatus();
  }, []);

  const checkSystemStatus = async () => {
    const info = {
      supabaseConnected: false,
      authEnabled: false,
      tablesExist: false,
      userCount: 0,
      profileCount: 0
    };

    try {
      // Test Supabase connection
      const { data: testData, error: testError } = await supabase
        .from('content_sections')
        .select('count')
        .limit(1);

      if (!testError) {
        info.supabaseConnected = true;
        info.tablesExist = true;
      }

      // Test auth
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        info.authEnabled = true;
      }

      // Count users and profiles
      const { data: userData } = await supabase.auth.admin.listUsers();
      if (userData) {
        info.userCount = userData.users?.length || 0;
      }

      const { data: profileData } = await supabase
        .from('user_profiles')
        .select('count');
      
      if (profileData) {
        info.profileCount = profileData.length;
      }

    } catch (error) {
      console.error('Debug check error:', error);
    }

    setDebugInfo(info);
  };

  return (
    <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg max-w-2xl mx-auto mt-8">
      <h2 className="text-xl font-bold mb-4 text-yellow-800">🔧 Authentication Debug</h2>
      
      <div className="space-y-4">
        <div>
          <strong>Auth Context:</strong>
          <ul className="ml-4 mt-2 space-y-1 text-sm">
            <li>Loading: {loading ? 'Yes' : 'No'}</li>
            <li>User: {user ? 'Logged in' : 'Not logged in'}</li>
            <li>Profile: {userProfile ? 'Loaded' : 'Not loaded'}</li>
            <li>Error: {authError || 'None'}</li>
          </ul>
        </div>

        <div>
          <strong>System Status:</strong>
          <ul className="ml-4 mt-2 space-y-1 text-sm">
            <li>Supabase Connected: {debugInfo.supabaseConnected ? '✅' : '❌'}</li>
            <li>Auth Enabled: {debugInfo.authEnabled ? '✅' : '❌'}</li>
            <li>Tables Exist: {debugInfo.tablesExist ? '✅' : '❌'}</li>
            <li>User Count: {debugInfo.userCount}</li>
            <li>Profile Count: {debugInfo.profileCount}</li>
          </ul>
        </div>

        {user && (
          <div>
            <strong>Current User:</strong>
            <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto">
              {JSON.stringify(user, null, 2)}
            </pre>
          </div>
        )}

        {userProfile && (
          <div>
            <strong>User Profile:</strong>
            <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto">
              {JSON.stringify(userProfile, null, 2)}
            </pre>
          </div>
        )}

        <button 
          onClick={checkSystemStatus}
          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
        >
          Refresh Debug Info
        </button>
      </div>
    </div>
  );
};

export default AuthDebug; 
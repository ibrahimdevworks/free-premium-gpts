import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import AuthHeader from './components/AuthHeader';
import LoginForm from './components/LoginForm';
import LoadingOverlay from './components/LoadingOverlay';
import SecurityFeatures from './components/SecurityFeatures';

const LoginScreen = () => {
  const navigate = useNavigate();
  const { signIn, user, loading } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showLoadingOverlay, setShowLoadingOverlay] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    if (user && !loading) {
      navigate('/chat-interface');
    }
  }, [user, loading, navigate]);

  const handleLogin = async (formData) => {
    setIsLoading(true);
    setShowLoadingOverlay(true);
    setError('');

    try {
      const result = await signIn(formData.email, formData.password);
      
      if (result.success) {
        // Additional delay for smooth transition
        await new Promise(resolve => setTimeout(resolve, 1000));
        navigate('/chat-interface');
      } else {
        setError(result.error || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
      setShowLoadingOverlay(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AuthHeader />
      
      <main className="pt-20 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center min-h-[calc(100vh-6rem)]">
            <div className="w-full flex items-center justify-center gap-16">
              {/* Login Form */}
              <div className="flex-1 max-w-md">
                <LoginForm 
                  onLogin={handleLogin}
                  isLoading={isLoading}
                  error={error}
                />
              </div>

              {/* Security Features - Desktop Only */}
              <div className="flex-1">
                <SecurityFeatures />
              </div>
            </div>
          </div>

          {/* Demo Credentials Info */}
          <div className="mt-8 max-w-md mx-auto">
            <div className="bg-accent/5 border border-accent/20 rounded-interactive p-4">
              <div className="text-center">
                <h3 className="font-medium text-accent mb-2">Demo Credentials</h3>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p><strong>Email:</strong> demo@freepremiumgpts.com</p>
                  <p><strong>Password:</strong> demo123</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Note: You'll need to register with these credentials first
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <LoadingOverlay 
        isVisible={showLoadingOverlay} 
        message="Authenticating your account..."
      />
    </div>
  );
};

export default LoginScreen;
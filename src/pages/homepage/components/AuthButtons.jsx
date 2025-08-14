import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, LogIn } from 'lucide-react';

const AuthButtons = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <button
        onClick={() => navigate('/registration-screen')}
        className="flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors w-full sm:w-auto"
      >
        <UserPlus className="w-5 h-5" />
        Get Started Free
      </button>
      
      <button
        onClick={() => navigate('/login-screen')}
        className="flex items-center gap-2 border border-accent text-accent px-6 py-3 rounded-lg font-semibold hover:bg-accent/10 transition-colors w-full sm:w-auto"
      >
        <LogIn className="w-5 h-5" />
        Sign In
      </button>
      
      <div className="text-center mt-4 sm:mt-0 sm:ml-4">
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login-screen')}
            className="text-accent hover:text-accent/80 font-medium"
          >
            Sign in here
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthButtons;
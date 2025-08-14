import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

const LoginForm = ({ isLoading: propIsLoading, error: propError }) => {
  const navigate = useNavigate();
  const { signIn, authError } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear errors when user starts typing
    if (error || authError) {
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn(formData.email, formData.password);
      
      if (result.success) {
        // Successful login - navigate to chat interface
        navigate('/chat-interface');
      } else {
        setError(result.error || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const finalError = error || authError || propError;
  const finalIsLoading = isLoading || propIsLoading;

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
        <p className="text-muted-foreground">
          Sign in to continue your AI conversations
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 bg-background"
            placeholder="Enter your email"
            disabled={finalIsLoading}
          />
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 pr-12 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 bg-background"
              placeholder="Enter your password"
              disabled={finalIsLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              disabled={finalIsLoading}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleInputChange}
              className="rounded border-border text-accent focus:ring-accent/50"
              disabled={finalIsLoading}
            />
            <span className="ml-2 text-sm text-muted-foreground">Remember me</span>
          </label>
          
          <button
            type="button"
            className="text-sm text-accent hover:text-accent/80 transition-colors"
            disabled={finalIsLoading}
          >
            Forgot password?
          </button>
        </div>

        {/* Error Message */}
        {finalError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">{finalError}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={finalIsLoading}
          className="w-full bg-accent text-accent-foreground py-3 px-4 rounded-lg font-medium hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {finalIsLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Signing In...
            </>
          ) : (
            'Sign In'
          )}
        </button>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-muted-foreground">
            Don't have an account?{' '}
            <Link
              to="/registration-screen"
              className="text-accent hover:text-accent/80 font-medium transition-colors"
            >
              Sign up here
            </Link>
          </p>
        </div>
      </form>

      {/* Demo Notice */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="text-center">
          <h3 className="font-medium text-blue-900 mb-2">Demo Access Available</h3>
          <p className="text-sm text-blue-700 mb-3">
            Want to try before signing up? Use our demo credentials:
          </p>
          <div className="text-sm text-blue-800 space-y-1">
            <p><strong>Email:</strong> demo@freepremiumgpts.com</p>
            <p><strong>Password:</strong> demo123</p>
          </div>
          <p className="text-xs text-blue-600 mt-2">
            Or create your own account for full features and chat history
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import RegistrationForm from './components/RegistrationForm';
import SocialRegistration from './components/SocialRegistration';
import OnboardingNotice from './components/OnboardingNotice';

const RegistrationScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/chat-interface');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="pt-20 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Registration Section */}
            <div className="space-y-8">
              {/* Registration Form */}
              <RegistrationForm />
              
              {/* Social Registration */}
              <SocialRegistration />
            </div>

            {/* Onboarding Notice */}
            <div className="hidden lg:block">
              <OnboardingNotice />
            </div>
          </div>

          {/* Mobile Onboarding Notice */}
          <div className="lg:hidden">
            <OnboardingNotice />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="/contact-us" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                Contact Us
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Free Premium GPTs. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RegistrationScreen;
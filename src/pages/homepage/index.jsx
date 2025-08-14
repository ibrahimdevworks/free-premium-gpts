import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/ui/Header';
import ChatBox from './components/ChatBox';
import ModelTable from './components/ModelTable';
import ContentSections from './components/ContentSections';
import WebsiteFeatures from './components/WebsiteFeatures';
import AuthButtons from './components/AuthButtons';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const Homepage = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Allow initial auth loading to complete
    const timer = setTimeout(() => {
      setIsInitializing(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading || isInitializing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Free Premium Gpts - AI-Powered Chat Platform | 14 Advanced Models</title>
        <meta name="description" content="Access 14 premium AI chat models for free. Boost productivity, spark creativity, and solve complex problems with GROQ Cloud-powered GPTs." />
        <meta name="keywords" content="free premium gpts, AI chat, GROQ cloud, productivity AI, creative AI, problem solving AI, multilingual AI" />
        <meta property="og:title" content="Free Premium Gpts - AI-Powered Chat Platform" />
        <meta property="og:description" content="Access 14 premium AI chat models for free. Boost productivity, spark creativity, and solve complex problems." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header user={user} />
        
        <main className="pt-16">
          {/* Hero Section with Chat Box */}
          <section className="py-12 px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                Free Premium <span className="text-accent">GPTs</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Access 14 advanced AI chat models powered by GROQ Cloud. 
                Boost productivity, spark creativity, and solve complex problems - all for free.
              </p>

              {/* Chat Box */}
              <div className="mb-8">
                <ChatBox user={user} />
              </div>

              {/* Auth Buttons */}
              {!user && (
                <AuthButtons />
              )}
            </div>
          </section>

          {/* Model Selection Table */}
          <section className="py-12 px-4 bg-accent/5">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">
                Choose Your AI Chat Style
              </h2>
              <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
                Choose a chat style from the dropdown menu to get the perfect response! Each style is powered by a specific GROQ Cloud model, listed for clarity. Quick Chat (Llama-3.1-8b-instant) is the default, great for most conversations. Try others like Creative Chat for fun ideas or Deep Thinker for complex questions. Deep Thinking models take up to 15 seconds for detailed responses over 50 words, ensuring thoughtful answers.
              </p>
              <ModelTable />
            </div>
          </section>

          {/* Content Sections - The 5 Long Questions */}
          <section className="py-12 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">
                Discover the Benefits of Free Premium GPTs
              </h2>
              <ContentSections />
            </div>
          </section>

          {/* Website Features Table */}
          <section className="py-12 px-4 bg-accent/5">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">
                Website Features
              </h2>
              <WebsiteFeatures />
            </div>
          </section>



          {/* Call to Action */}
          <section className="py-16 px-4 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">
                Ready to Experience AI Excellence?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join thousands of users who are already boosting their productivity with our free premium AI models.
              </p>
              {user ? (
                <button
                  onClick={() => navigate('/chat-interface')}
                  className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
                >
                  Start Chatting Now
                </button>
              ) : (
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => navigate('/registration-screen')}
                    className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
                  >
                    Get Started Free
                  </button>
                  <button
                    onClick={() => navigate('/login-screen')}
                    className="border border-accent text-accent px-8 py-3 rounded-lg font-semibold hover:bg-accent/10 transition-colors"
                  >
                    Sign In
                  </button>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default Homepage;
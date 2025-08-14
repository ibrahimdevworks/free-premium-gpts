import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import { useAuth } from '../../contexts/AuthContext';
import { Brain, Users, Zap, Shield, Globe, Sparkles } from 'lucide-react';

const AboutUs = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "14 Advanced AI Models",
      description: "Access to cutting-edge GROQ Cloud models including Quick Chat, Deep Thinker, Creative Chat, and specialized multilingual assistants."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning Fast Responses",
      description: "GROQ Cloud's optimized infrastructure ensures rapid AI responses, with Deep Thinking models providing thoughtful 15-second analysis for complex queries."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "User-Centric Design",
      description: "Intuitive interface designed for students, professionals, and creators. No technical expertise required - just select your style and start chatting."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Privacy First",
      description: "Secure data handling with Supabase authentication, encryption, and transparent privacy practices. Your conversations are protected."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Accessibility",
      description: "Multilingual support and international accessibility, breaking down language barriers with specialized translation and cultural context models."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Continuous Innovation",
      description: "Regular updates with the latest AI capabilities, model improvements, and feature enhancements based on user feedback."
    }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Free Premium Gpts</title>
        <meta name="description" content="Learn about Free Premium Gpts mission to democratize access to advanced AI chat models. Discover our story and commitment to AI accessibility." />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header user={user} />
        
        <main className="pt-16 py-12 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                About Free Premium <span className="text-accent">GPTs</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Democratizing access to advanced AI technology by providing free access to premium chat models, 
                empowering users worldwide to enhance productivity, creativity, and problem-solving capabilities.
              </p>
            </div>

            {/* Mission Section */}
            <section className="mb-16">
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-8">
                <h2 className="text-3xl font-bold text-foreground mb-6 text-center">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
                  In 2025's rapidly evolving AI landscape, we believe that everyone deserves access to cutting-edge artificial intelligence, 
                  regardless of their financial situation. Free Premium GPTs bridges the gap between expensive AI subscriptions and 
                  the growing need for intelligent assistance in daily life, work, and creative endeavors.
                </p>
              </div>
            </section>

            {/* Story Section */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-8">Our Story</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Founded in 2025, Free Premium GPTs was born from a simple observation: while AI technology was advancing at 
                  unprecedented speed, access to the most capable models remained limited by subscription paywalls and technical barriers. 
                  Students struggled to afford AI tools for research, small business owners couldn't justify expensive subscriptions, 
                  and creative individuals found themselves locked out of AI-powered inspiration.
                </p>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our founding team, composed of AI researchers, software engineers, and user experience designers, recognized that 
                  the true potential of artificial intelligence could only be realized when it became universally accessible. 
                  We partnered with GROQ Cloud to leverage their lightning-fast inference technology, creating a platform that 
                  delivers enterprise-grade AI capabilities without the enterprise price tag.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  Today, Free Premium GPTs serves thousands of users worldwide, from students writing research papers to entrepreneurs 
                  developing business strategies, from artists seeking creative inspiration to professionals solving complex problems. 
                  Every conversation represents our commitment to democratizing AI and empowering human potential.
                </p>
              </div>
            </section>

            {/* Features Grid */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">What Makes Us Different</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div key={index} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="text-accent mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Technology Section */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-8">Powered by Cutting-Edge Technology</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">GROQ Cloud Infrastructure</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Built on GROQ's revolutionary Language Processing Unit (LPU) technology, our platform delivers 
                    inference speeds up to 10x faster than traditional GPU-based solutions, ensuring responsive 
                    AI interactions even for complex Deep Thinking models.
                  </p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Supabase Backend</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Secure, scalable database infrastructure with real-time capabilities, ensuring your data is 
                    protected while enabling features like chat history synchronization and personalized experiences.
                  </p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Modern Web Architecture</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Built with React and deployed on Netlify's edge network for global performance, accessibility, 
                    and reliability. Our responsive design works seamlessly across desktop and mobile devices.
                  </p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Privacy by Design</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    GDPR-compliant data handling, end-to-end encryption, and transparent privacy practices ensure 
                    your conversations remain confidential while still enabling personalized AI experiences.
                  </p>
                </div>
              </div>
            </section>

            {/* Team Section */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Our Commitment</h2>
              <div className="bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 rounded-lg p-8">
                <div className="text-center">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    We're committed to maintaining Free Premium GPTs as a truly accessible platform. Our sustainable 
                    business model, supported by ethical advertising partnerships, ensures we can continue providing 
                    free access to advanced AI without compromising user experience or data privacy.
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-6 mt-8">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent mb-2">Always Free</div>
                      <p className="text-sm text-muted-foreground">Core AI features remain free forever</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent mb-2">Privacy First</div>
                      <p className="text-sm text-muted-foreground">Your data and conversations stay private</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent mb-2">Continuous Innovation</div>
                      <p className="text-sm text-muted-foreground">Regular updates with latest AI capabilities</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <section className="text-center">
              <h2 className="text-3xl font-bold text-foreground mb-6">Join the AI Revolution</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Experience the future of AI-powered productivity, creativity, and problem-solving. 
                Join thousands of users who are already leveraging Free Premium GPTs for their daily tasks.
              </p>
              
              <div className="flex gap-4 justify-center">
                {!user ? (
                  <>
                    <a
                      href="/registration-screen"
                      className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
                    >
                      Get Started Free
                    </a>
                    <a
                      href="/chat-interface"
                      className="border border-accent text-accent px-8 py-3 rounded-lg font-semibold hover:bg-accent/10 transition-colors"
                    >
                      Try Demo
                    </a>
                  </>
                ) : (
                  <a
                    href="/chat-interface"
                    className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
                  >
                    Start Chatting
                  </a>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
};

export default AboutUs;
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useForm } from 'react-hook-form';
import Header from '../../components/ui/Header';
import { useAuth } from '../../contexts/AuthContext';
import { Mail, MessageSquare, Clock, Send, CheckCircle } from 'lucide-react';

const ContactUs = () => {
  const { user } = useAuth();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Contact form submission:', data);
    setIsSubmitted(true);
    setIsSubmitting(false);
    reset();
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Support",
      content: "contact@freepremiumgpts.com",
      description: "Send us an email for detailed inquiries"
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "General Questions",
      content: "Use the form below",
      description: "Quick questions and feedback"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Response Time",
      content: "Within 48 hours",
      description: "We typically respond quickly"
    }
  ];

  const commonTopics = [
    {
      title: "Technical Support",
      description: "Issues with AI models, chat functionality, or account access",
      topics: ["Model not responding", "Login problems", "Performance issues", "Feature requests"]
    },
    {
      title: "Account & Privacy",
      description: "Account management, data privacy, and security concerns",
      topics: ["Account deletion", "Data export", "Privacy questions", "Security concerns"]
    },
    {
      title: "General Inquiries",
      description: "Questions about our service, features, or partnerships",
      topics: ["How it works", "Partnership opportunities", "Media inquiries", "Feedback"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us - Free Premium Gpts</title>
        <meta name="description" content="Get in touch with Free Premium Gpts team. Contact us for support, questions, or feedback about our AI chat platform." />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header user={user} />
        
        <main className="pt-16 py-12 px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Contact <span className="text-accent">Us</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Have questions about Free Premium GPTs? We're here to help! 
                Reach out for support, feedback, or general inquiries.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">Send us a Message</h2>
                  
                  {isSubmitted && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="text-green-800 font-medium">Message sent successfully!</p>
                        <p className="text-green-600 text-sm">We'll get back to you within 48 hours.</p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          {...register('name', { required: 'Name is required' })}
                          className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 bg-background"
                          placeholder="Your full name"
                          defaultValue={user?.userProfile?.full_name || ''}
                        />
                        {errors.name && (
                          <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          {...register('email', { 
                            required: 'Email is required',
                            pattern: {
                              value: /^\S+@\S+$/i,
                              message: 'Invalid email address'
                            }
                          })}
                          className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 bg-background"
                          placeholder="your@email.com"
                          defaultValue={user?.email || ''}
                        />
                        {errors.email && (
                          <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Subject *
                      </label>
                      <select
                        {...register('subject', { required: 'Please select a subject' })}
                        className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 bg-background"
                      >
                        <option value="">Select a topic...</option>
                        <option value="technical">Technical Support</option>
                        <option value="account">Account & Privacy</option>
                        <option value="general">General Inquiry</option>
                        <option value="feedback">Feedback</option>
                        <option value="partnership">Partnership</option>
                        <option value="media">Media Inquiry</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.subject && (
                        <p className="text-red-600 text-sm mt-1">{errors.subject.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Message *
                      </label>
                      <textarea
                        {...register('message', { 
                          required: 'Message is required',
                          minLength: {
                            value: 10,
                            message: 'Message must be at least 10 characters'
                          }
                        })}
                        rows={6}
                        className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 bg-background resize-none"
                        placeholder="Tell us how we can help you..."
                      />
                      {errors.message && (
                        <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>

              {/* Contact Information & FAQ */}
              <div className="space-y-8">
                {/* Contact Info */}
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">Get in Touch</h2>
                  <div className="space-y-4">
                    {contactInfo.map((info, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
                        <div className="text-accent mt-1">
                          {info.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{info.title}</h3>
                          <p className="text-accent font-medium">{info.content}</p>
                          <p className="text-sm text-muted-foreground">{info.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Common Topics */}
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-6">Common Topics</h3>
                  <div className="space-y-6">
                    {commonTopics.map((topic, index) => (
                      <div key={index} className="bg-card border border-border rounded-lg p-6">
                        <h4 className="font-semibold text-foreground mb-2">{topic.title}</h4>
                        <p className="text-muted-foreground text-sm mb-4">{topic.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {topic.topics.map((item, itemIndex) => (
                            <span
                              key={itemIndex}
                              className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full border border-accent/20"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Links */}
                <div className="bg-accent/5 border border-accent/20 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Quick Links</h3>
                  <div className="space-y-2">
                    <a
                      href="/privacy-policy"
                      className="block text-accent hover:text-accent/80 transition-colors"
                    >
                      Privacy Policy →
                    </a>
                    <a
                      href="/terms-of-service"
                      className="block text-accent hover:text-accent/80 transition-colors"
                    >
                      Terms of Service →
                    </a>
                    <a
                      href="/about-us"
                      className="block text-accent hover:text-accent/80 transition-colors"
                    >
                      About Us →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default ContactUs;
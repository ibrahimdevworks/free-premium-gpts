import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import { useAuth } from '../../contexts/AuthContext';

const PrivacyPolicy = () => {
  const { user } = useAuth();

  return (
    <>
      <Helmet>
        <title>Privacy Policy - Free Premium Gpts</title>
        <meta name="description" content="Learn how Free Premium Gpts protects your privacy and handles your data. Comprehensive privacy policy covering data collection, usage, and rights." />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header user={user} />
        
        <main className="pt-16 py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h1 className="text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
              
              <p className="text-muted-foreground mb-8">
                <strong>Last updated:</strong> July 28, 2025
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Free Premium Gpts ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our AI chat platform powered by GROQ Cloud technology.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Information We Collect</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">Personal Information</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• <strong>Account Information:</strong> Email address, name, and password when you create an account</li>
                  <li>• <strong>Profile Data:</strong> Display name, preferences, and account settings</li>
                  <li>• <strong>Authentication Data:</strong> Login credentials securely managed through Supabase Auth</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Usage Information</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• <strong>Chat Interactions:</strong> Messages you send to our AI models and the responses generated</li>
                  <li>• <strong>Model Usage:</strong> Which AI models you select and interact with</li>
                  <li>• <strong>Session Data:</strong> Anonymized session IDs for unauthenticated users</li>
                  <li>• <strong>Technical Data:</strong> Response times, error logs, and performance metrics</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Automatically Collected Information</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>• <strong>Device Information:</strong> Browser type, operating system, IP address</li>
                  <li>• <strong>Usage Analytics:</strong> Page views, time spent on site, navigation patterns</li>
                  <li>• <strong>Cookies:</strong> Used for authentication, preferences, and Google AdSense</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">How We Use Your Information</h2>
                <ul className="text-muted-foreground space-y-2">
                  <li>• <strong>Service Provision:</strong> Enable AI chat functionality and maintain your account</li>
                  <li>• <strong>Personalization:</strong> Save your chat history, model preferences, and settings</li>
                  <li>• <strong>Communication:</strong> Send important account updates and service notifications</li>
                  <li>• <strong>Improvement:</strong> Analyze usage patterns to enhance our AI models and user experience</li>
                  <li>• <strong>Security:</strong> Detect and prevent fraud, abuse, and unauthorized access</li>
                  <li>• <strong>Legal Compliance:</strong> Meet legal obligations and enforce our terms of service</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Data Sharing and Disclosure</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">Third-Party Services</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• <strong>GROQ Cloud:</strong> Chat messages are processed by GROQ Cloud's AI models</li>
                  <li>• <strong>Supabase:</strong> Database and authentication services for secure data storage</li>
                  <li>• <strong>Google AdSense:</strong> Cookie-based advertising that may collect browsing data</li>
                  <li>• <strong>Analytics Providers:</strong> Anonymized usage statistics for service improvement</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Legal Requirements</h3>
                <p className="text-muted-foreground mb-4">
                  We may disclose your information if required by law, court order, or government request, or to protect our rights, property, or safety.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Data Security</h2>
                <ul className="text-muted-foreground space-y-2">
                  <li>• <strong>Encryption:</strong> All data transmission uses HTTPS encryption</li>
                  <li>• <strong>Authentication:</strong> Secure password hashing and session management</li>
                  <li>• <strong>Access Controls:</strong> Strict database permissions and row-level security</li>
                  <li>• <strong>Regular Monitoring:</strong> Continuous security assessments and updates</li>
                  <li>• <strong>Data Minimization:</strong> We collect only necessary information for service provision</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Your Rights and Choices</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">Account Management</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• <strong>Access:</strong> View and download your personal data through your account settings</li>
                  <li>• <strong>Update:</strong> Modify your profile information and preferences at any time</li>
                  <li>• <strong>Delete:</strong> Request account deletion and data removal</li>
                  <li>• <strong>Export:</strong> Download your chat history and account data</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Privacy Controls</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>• <strong>Cookie Management:</strong> Control cookie preferences in your browser</li>
                  <li>• <strong>Marketing Opt-out:</strong> Unsubscribe from non-essential communications</li>
                  <li>• <strong>Data Portability:</strong> Transfer your data to another service</li>
                  <li>• <strong>Anonymization:</strong> Request anonymization of your chat interactions</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Cookies and Tracking</h2>
                <p className="text-muted-foreground mb-4">
                  We use cookies and similar technologies to enhance your experience:
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li>• <strong>Essential Cookies:</strong> Required for authentication and core functionality</li>
                  <li>• <strong>Preference Cookies:</strong> Remember your model selections and settings</li>
                  <li>• <strong>Analytics Cookies:</strong> Understand how you use our service (anonymized)</li>
                  <li>• <strong>Advertising Cookies:</strong> Google AdSense for relevant ad targeting</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">International Data Transfers</h2>
                <p className="text-muted-foreground">
                  Your data may be processed in countries other than your own. We ensure appropriate safeguards are in place to protect your information in accordance with applicable data protection laws, including GDPR for European users.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Children's Privacy</h2>
                <p className="text-muted-foreground">
                  Our service is not intended for children under 13. We do not knowingly collect personal information from children under 13. If we become aware that a child under 13 has provided us with personal information, we will delete such information immediately.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Changes to This Privacy Policy</h2>
                <p className="text-muted-foreground">
                  We may update this Privacy Policy periodically to reflect changes in our practices or applicable laws. We will notify you of any material changes by posting the updated policy on our website and updating the "Last updated" date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Us</h2>
                <p className="text-muted-foreground mb-4">
                  If you have questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                  <p className="text-muted-foreground">
                    <strong>Email:</strong> privacy@freepremiumgpts.com<br />
                    <strong>Contact Form:</strong> <a href="/contact-us" className="text-accent hover:text-accent/80">Visit our Contact Us page</a><br />
                    <strong>Response Time:</strong> We typically respond within 48 hours
                  </p>
                </div>
              </section>

              <section className="border-t border-border pt-8">
                <p className="text-sm text-muted-foreground">
                  This Privacy Policy is effective as of July 28, 2025, and reflects our commitment to transparency and user privacy in the rapidly evolving AI landscape of 2025.
                </p>
              </section>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default PrivacyPolicy;
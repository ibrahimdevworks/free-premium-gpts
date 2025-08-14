import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import { useAuth } from '../../contexts/AuthContext';

const TermsOfService = () => {
  const { user } = useAuth();

  return (
    <>
      <Helmet>
        <title>Terms of Service - Free Premium Gpts</title>
        <meta name="description" content="Read Free Premium Gpts Terms of Service. Understand your rights and responsibilities when using our AI chat platform." />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header user={user} />
        
        <main className="pt-16 py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h1 className="text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
              
              <p className="text-muted-foreground mb-8">
                <strong>Last updated:</strong> July 28, 2025
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Agreement to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using Free Premium Gpts ("the Service," "we," "us," or "our"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of these terms, you may not access the Service. These Terms apply to all visitors, users, and others who access or use the Service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Description of Service</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Free Premium Gpts is an AI-powered chat platform that provides free access to advanced language models powered by GROQ Cloud technology. Our Service includes:
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Access to 14 different AI chat models with varying capabilities</li>
                  <li>• Real-time chat interface with AI assistants</li>
                  <li>• User account management and chat history storage</li>
                  <li>• Educational content about AI benefits and use cases</li>
                  <li>• Secure authentication and data protection</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">User Accounts</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">Account Creation</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• You must provide accurate and complete information when creating an account</li>
                  <li>• You are responsible for maintaining the security of your account credentials</li>
                  <li>• You must be at least 13 years old to create an account</li>
                  <li>• One person may not maintain more than one account</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Account Responsibilities</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>• You are responsible for all activities that occur under your account</li>
                  <li>• You must notify us immediately of any unauthorized use of your account</li>
                  <li>• We reserve the right to terminate accounts that violate these Terms</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Acceptable Use Policy</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">Permitted Uses</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• Educational and research purposes</li>
                  <li>• Professional productivity and business applications</li>
                  <li>• Creative writing and content generation</li>
                  <li>• Personal assistance and problem-solving</li>
                  <li>• Language learning and translation</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Prohibited Uses</h3>
                <p className="text-muted-foreground mb-4">You agree not to use the Service for:</p>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Illegal activities or content that violates applicable laws</li>
                  <li>• Generating harmful, abusive, or discriminatory content</li>
                  <li>• Creating misleading information or deepfakes</li>
                  <li>• Attempting to circumvent usage limitations or security measures</li>
                  <li>• Reverse engineering or attempting to extract model weights</li>
                  <li>• Commercial redistribution of AI-generated content without attribution</li>
                  <li>• Automated scraping or excessive API usage</li>
                  <li>• Impersonating others or misrepresenting your identity</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Content and Intellectual Property</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">Your Content</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• You retain ownership of content you submit to the Service</li>
                  <li>• You grant us a license to process your content to provide the Service</li>
                  <li>• You are responsible for ensuring your content does not violate third-party rights</li>
                  <li>• We may remove content that violates these Terms or applicable laws</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">AI-Generated Content</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• AI responses are generated based on your prompts and model training</li>
                  <li>• You may use AI-generated content subject to these Terms</li>
                  <li>• We do not claim ownership of AI-generated content</li>
                  <li>• AI-generated content may not be unique and could be similar to content generated for other users</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Our Intellectual Property</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>• The Service, including its design, features, and underlying technology, is protected by intellectual property laws</li>
                  <li>• You may not copy, modify, or create derivative works of our Service</li>
                  <li>• Our trademarks and logos may not be used without written permission</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Privacy and Data Protection</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Your privacy is important to us. Our Privacy Policy, which is incorporated into these Terms by reference, explains how we collect, use, and protect your information when you use the Service.
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li>• We process your data in accordance with applicable privacy laws</li>
                  <li>• Chat conversations may be stored to improve our Service</li>
                  <li>• You can request data deletion through your account settings</li>
                  <li>• We implement security measures to protect your personal information</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Service Availability and Modifications</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">Service Availability</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• We strive to maintain high service availability but cannot guarantee 100% uptime</li>
                  <li>• Planned maintenance will be announced in advance when possible</li>
                  <li>• We may temporarily limit or suspend access during high-demand periods</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Service Modifications</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>• We may modify, update, or discontinue features of the Service</li>
                  <li>• We will provide reasonable notice of significant changes</li>
                  <li>• Continued use of the Service constitutes acceptance of modifications</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Disclaimers and Limitations of Liability</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">Service Disclaimers</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• The Service is provided "as is" without warranties of any kind</li>
                  <li>• AI-generated content may contain inaccuracies or errors</li>
                  <li>• You should verify important information from authoritative sources</li>
                  <li>• We do not guarantee the accuracy, completeness, or reliability of AI responses</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Limitation of Liability</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To the maximum extent permitted by law, Free Premium Gpts shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or use, arising out of or related to your use of the Service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Advertising and Third-Party Services</h2>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Our Service may display advertisements through Google AdSense</li>
                  <li>• We are not responsible for the content or accuracy of third-party advertisements</li>
                  <li>• Third-party services have their own terms and privacy policies</li>
                  <li>• We may receive compensation from advertising partners</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Termination</h2>
                
                <h3 className="text-xl font-medium text-foreground mb-3">Termination by You</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• You may terminate your account at any time through account settings</li>
                  <li>• You may stop using the Service at any time</li>
                  <li>• Account termination does not automatically delete your data</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Termination by Us</h3>
                <ul className="text-muted-foreground space-y-2 mb-4">
                  <li>• We may terminate accounts that violate these Terms</li>
                  <li>• We may suspend the Service for maintenance or security reasons</li>
                  <li>• We will provide notice of termination when possible</li>
                </ul>

                <h3 className="text-xl font-medium text-foreground mb-3">Effect of Termination</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Upon termination, your right to use the Service ceases immediately</li>
                  <li>• We may retain certain data as required by law or for legitimate business purposes</li>
                  <li>• Provisions of these Terms that should survive termination will remain in effect</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Governing Law and Dispute Resolution</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  These Terms are governed by and construed in accordance with applicable laws. Any disputes arising from these Terms or your use of the Service will be resolved through binding arbitration, except where prohibited by law.
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Informal resolution: We encourage contacting us directly to resolve disputes</li>
                  <li>• Class action waiver: Disputes must be resolved individually, not as part of a class action</li>
                  <li>• Limitation period: Claims must be brought within one year of the dispute arising</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update these Terms periodically to reflect changes in our Service or applicable laws. We will notify users of material changes by posting the updated Terms on our website and updating the "Last updated" date. Your continued use of the Service after changes become effective constitutes acceptance of the new Terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Information</h2>
                <p className="text-muted-foreground mb-4">
                  If you have questions about these Terms, please contact us:
                </p>
                <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                  <p className="text-muted-foreground">
                    <strong>Email:</strong> legal@freepremiumgpts.com<br />
                    <strong>Contact Form:</strong> <a href="/contact-us" className="text-accent hover:text-accent/80">Visit our Contact Us page</a><br />
                    <strong>Subject Line:</strong> "Terms of Service Inquiry"
                  </p>
                </div>
              </section>

              <section className="border-t border-border pt-8">
                <p className="text-sm text-muted-foreground">
                  These Terms of Service are effective as of July 28, 2025. By using Free Premium Gpts, you acknowledge that you have read, understood, and agree to be bound by these Terms.
                </p>
              </section>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default TermsOfService;
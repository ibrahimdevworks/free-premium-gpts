import React from 'react';
import Icon from '../../../components/AppIcon';

const OnboardingNotice = () => {
  const benefits = [
    {
      icon: "MessageSquare",
      title: "14 AI Models",
      description: "Access to diverse GROQ Cloud text-to-text models for every use case"
    },
    {
      icon: "History",
      title: "Chat History",
      description: "Save and revisit your conversations across all devices"
    },
    {
      icon: "Zap",
      title: "Fast Responses",
      description: "Lightning-fast AI responses with advanced processing capabilities"
    },
    {
      icon: "Shield",
      title: "Secure & Private",
      description: "Your data is encrypted and protected with enterprise-grade security"
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg border border-primary/10 p-6">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-3">
            <Icon name="Sparkles" size={24} color="white" strokeWidth={2} />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Welcome to Free Premium GPTs</h3>
          <p className="text-sm text-muted-foreground">
            You're about to unlock powerful AI capabilities completely free
          </p>
        </div>

        {/* Benefits List */}
        <div className="space-y-4">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon name={benefit.icon} size={16} color="var(--color-primary)" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-foreground mb-1">{benefit.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Users" size={14} />
            <span>Join 50,000+ users already using Free Premium GPTs</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingNotice;
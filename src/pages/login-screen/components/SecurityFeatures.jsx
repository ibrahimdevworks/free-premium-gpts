import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityFeatures = () => {
  const features = [
    {
      icon: 'Shield',
      title: 'Secure Authentication',
      description: 'Your data is protected with enterprise-grade security'
    },
    {
      icon: 'Lock',
      title: 'Privacy First',
      description: 'We never share your personal information with third parties'
    },
    {
      icon: 'Zap',
      title: 'Instant Access',
      description: 'Get immediate access to 14 powerful AI models'
    }
  ];

  return (
    <div className="hidden lg:block w-full max-w-md">
      <div className="space-y-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Trusted by Thousands
          </h2>
          <p className="text-muted-foreground">
            Join our community of users who trust us with their AI conversations
          </p>
        </div>

        <div className="space-y-4">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-card border border-border rounded-interactive">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name={feature.icon} size={20} color="var(--color-primary)" />
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-accent/5 border border-accent/20 rounded-interactive p-4 text-center">
          <Icon name="Users" size={24} color="var(--color-accent)" className="mx-auto mb-2" />
          <p className="text-sm text-accent font-medium">
            Over 10,000+ active users this month
          </p>
        </div>
      </div>
    </div>
  );
};

export default SecurityFeatures;
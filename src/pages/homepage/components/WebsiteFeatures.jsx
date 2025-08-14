import React from 'react';

const WebsiteFeatures = () => {
  const features = [
    {
      feature: 'Free Access to Most Models',
      description: 'Use a wide range of GROQ Cloud models at no cost.',
      benefit: 'Explore AI chat styles without spending.'
    },
    {
      feature: 'Variety of Chat Styles',
      description: 'Choose from 14 unique styles, like Quick Chat or Deep Thinker.',
      benefit: 'Get tailored responses for any task.'
    },
    {
      feature: 'Easy-to-Use Chat Box',
      description: 'Simple interface with a dropdown to pick models.',
      benefit: 'Start chatting instantly, no tech skills needed.'
    },
    {
      feature: 'Personalized Accounts',
      description: 'Sign up to save your chat history and preferences.',
      benefit: 'Enjoy a customized experience.'
    },
    {
      feature: 'Safe and Secure Chats',
      description: 'Privacy-first design with secure data handling.',
      benefit: 'Chat confidently with protected data.'
    }
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-border rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-accent/10">
            <th className="border border-border p-4 text-left font-semibold text-foreground">
              Feature
            </th>
            <th className="border border-border p-4 text-left font-semibold text-foreground">
              Description
            </th>
            <th className="border border-border p-4 text-left font-semibold text-foreground">
              Benefit
            </th>
          </tr>
        </thead>
        <tbody>
          {features.map((row, index) => (
            <tr key={index} className="hover:bg-accent/5 transition-colors">
              <td className="border border-border p-4">
                <span className="font-semibold text-accent">
                  {row.feature}
                </span>
              </td>
              <td className="border border-border p-4 text-muted-foreground">
                {row.description}
              </td>
              <td className="border border-border p-4 text-foreground">
                {row.benefit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WebsiteFeatures;
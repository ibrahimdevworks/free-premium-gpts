import React, { useState, useEffect } from 'react';
import contentService from '../../../utils/contentService';
import AdPlaceholder from './AdPlaceholder';

const ContentSections = () => {
  const [contentSections, setContentSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadContentSections();
  }, []);

  const loadContentSections = async () => {
    try {
      setLoading(true);
      const result = await contentService.getContentByCategory('benefits');
      
      if (result.success) {
        setContentSections(result.data);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load content sections');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="h-6 bg-accent/20 rounded mb-4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-accent/10 rounded"></div>
              <div className="h-4 bg-accent/10 rounded"></div>
              <div className="h-4 bg-accent/10 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 mb-4">Failed to load content: {error}</p>
        <button
          onClick={loadContentSections}
          className="bg-accent text-accent-foreground px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {contentSections.map((section, index) => (
        <article key={section.id} className="space-y-6">
          {/* Content Section */}
          <div className="prose prose-lg max-w-none">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              {section.title}
            </h3>
            <div className="text-muted-foreground leading-relaxed">
              {section.content}
            </div>
          </div>

          {/* AdSense Placeholder - 300x250 Rectangle */}
          <AdPlaceholder 
            size="300x250"
            label={`Ad Unit ${index + 1}`}
            className="mx-auto"
          />
          
          {/* Divider (except for last item) */}
          {index < contentSections.length - 1 && (
            <hr className="border-border my-8" />
          )}
        </article>
      ))}

      {/* Final Call to Action */}
      <div className="mt-16 p-8 bg-accent/5 border border-accent/20 rounded-lg text-center">
        <h3 className="text-2xl font-bold mb-4">Ready to Experience These Benefits?</h3>
        <p className="text-muted-foreground mb-6">
          Join thousands of users who are already leveraging Free Premium GPTs for productivity, creativity, and problem-solving.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/registration-screen"
            className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Get Started Free
          </a>
          <a
            href="/chat-interface"
            className="border border-accent text-accent px-6 py-3 rounded-lg font-semibold hover:bg-accent/10 transition-colors"
          >
            Try Demo Chat
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContentSections;
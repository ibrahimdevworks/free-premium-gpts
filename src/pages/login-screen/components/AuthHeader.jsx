import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AuthHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 h-15 bg-background/95 backdrop-blur-custom border-b border-border z-40">
      <div className="h-full px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Icon name="Zap" size={20} color="white" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-semibold text-foreground">Free Premium GPTs</span>
        </Link>

        {/* Sign Up Link */}
        <Link to="/registration-screen">
          <Button variant="default" size="sm">
            Sign Up
          </Button>
        </Link>
      </div>
    </header>
  );
};

export default AuthHeader;
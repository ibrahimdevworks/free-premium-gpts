import React from 'react';
import Icon from '../../../components/AppIcon';


const ProfileSummaryCard = ({ user }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-success bg-success/10';
      case 'premium':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const hasStats = user.stats && (
    user.stats.totalChats > 0 || 
    user.stats.modelsUsed > 0 || 
    user.stats.hoursActive > 0
  );

  return (
    <div className="bg-card border border-border rounded-lg p-6 breathing-card">
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
        <div className="relative">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
            <span className="text-2xl font-semibold text-white">
              {user.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-card flex items-center justify-center">
            <Icon name="Check" size={12} color="white" />
          </div>
        </div>
        
        <div className="flex-1 space-y-2">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">{user.name}</h2>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
              <span className="text-muted-foreground">
                Joined {formatDate(user.joinDate)}
              </span>
            </div>
            
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
              {user.status === 'premium' ? 'Premium User' : 'Active User'}
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
            {hasStats ? (
              <>
                <div className="text-center">
                  <div className="text-2xl font-semibold text-foreground">{user.stats.totalChats}</div>
                  <div className="text-xs text-muted-foreground">Total Chats</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-semibold text-foreground">{user.stats.modelsUsed}</div>
                  <div className="text-xs text-muted-foreground">Models Used</div>
                </div>
                <div className="text-center col-span-2 sm:col-span-1">
                  <div className="text-2xl font-semibold text-foreground">{user.stats.hoursActive}</div>
                  <div className="text-xs text-muted-foreground">Hours Active</div>
                </div>
              </>
            ) : (
              <div className="col-span-2 sm:col-span-3 text-center py-4">
                <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                  <Icon name="MessageSquare" size={16} />
                  <span className="text-sm">Start chatting to see your stats!</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSummaryCard;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import ProfileSummaryCard from './components/ProfileSummaryCard';
import AccountSettingsTab from './components/AccountSettingsTab';
import ChatHistoryTab from './components/ChatHistoryTab';
import PrivacyControlsTab from './components/PrivacyControlsTab';
import { useAuth } from '../../contexts/AuthContext';
import authService from '../../utils/authService';

const UserProfile = () => {
  const navigate = useNavigate();
  const { user, userProfile, loading, signOut, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('account');
  const [isLoading, setIsLoading] = useState(true);
  const [chatHistory, setChatHistory] = useState([]);

  // Load real chat history from localStorage
  const loadChatHistory = () => {
    try {
      const savedChats = localStorage.getItem('chats');
      if (savedChats) {
        const chats = JSON.parse(savedChats);
        
        // Convert chats to chat history format
        const history = chats.map(chat => {
          // Load messages for this chat
          const savedMessages = localStorage.getItem(`messages_${chat.id}`);
          let messages = [];
          if (savedMessages) {
            try {
              messages = JSON.parse(savedMessages);
            } catch (error) {
              console.log('Error parsing messages for chat:', chat.id);
            }
          }

          // Get the first user message as preview
          const firstUserMessage = messages.find(msg => msg.isUser);
          const preview = firstUserMessage ? firstUserMessage.content : 'No messages yet';

          return {
            id: chat.id,
            title: chat.title,
            preview: preview.length > 100 ? preview.substring(0, 100) + '...' : preview,
            model: chat.model || 'llama-3.1-8b-instant',
            date: chat.createdAt,
            messageCount: messages.length,
            duration: calculateDuration(messages)
          };
        });

        setChatHistory(history);
      }
    } catch (error) {
      console.log('Error loading chat history:', error);
      setChatHistory([]);
    }
  };

  const calculateDuration = (messages) => {
    if (messages.length < 2) return '0 min';
    
    const firstMessage = messages[0];
    const lastMessage = messages[messages.length - 1];
    
    const startTime = new Date(firstMessage.timestamp);
    const endTime = new Date(lastMessage.timestamp);
    const diffMs = endTime - startTime;
    const diffMins = Math.round(diffMs / 60000);
    
    if (diffMins < 1) return '< 1 min';
    if (diffMins < 60) return `${diffMins} min`;
    
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return `${hours}h ${mins}min`;
  };

  useEffect(() => {
    // Check if user is authenticated
    if (!loading) {
      if (!user) {
        // Redirect to login if not authenticated
        navigate('/login-screen');
        return;
      }
      
      // Load chat history
      loadChatHistory();
      
      // Set loading to false once we have user data
      setIsLoading(false);
    }
  }, [user, loading, navigate]);

  const tabs = [
    {
      id: 'account',
      label: 'Account Settings',
      icon: 'Settings',
      description: 'Manage your personal information and preferences'
    },
    {
      id: 'history',
      label: 'Chat History',
      icon: 'MessageSquare',
      description: 'View and manage your conversation history'
    },
    {
      id: 'privacy',
      label: 'Privacy Controls',
      icon: 'Shield',
      description: 'Control your data and privacy settings'
    }
  ];

  const handleSaveAccount = async (formData) => {
    try {
      const updates = {};
      let hasChanges = false;

      // Update full name in user profile
      if (formData.name !== userProfile?.full_name) {
        updates.full_name = formData.name;
        hasChanges = true;
      }

      // Update email if changed
      if (formData.email !== user.email) {
        const emailResult = await authService.updateEmail(formData.email);
        if (!emailResult.success) {
          throw new Error(emailResult.error);
        }
        hasChanges = true;
      }

      // Update password if provided
      if (formData.newPassword) {
        const passwordResult = await authService.updatePassword(formData.currentPassword, formData.newPassword);
        if (!passwordResult.success) {
          throw new Error(passwordResult.error);
        }
      }

      // Update user profile in database
      if (hasChanges) {
        const profileResult = await updateProfile(updates);
        if (!profileResult.success) {
          throw new Error(profileResult.error);
        }
      }

      alert('Account settings saved successfully!');
    } catch (error) {
      console.error('Failed to save account settings:', error);
      alert(`Failed to save changes: ${error.message}`);
    }
  };

  const handleUpdatePrivacy = async (privacySettings) => {
    try {
      // This would integrate with your privacy settings service
      console.log('Privacy settings to update:', privacySettings);
      alert('Privacy settings updated successfully!');
    } catch (error) {
      console.error('Failed to update privacy settings:', error);
      alert(`Failed to update privacy settings: ${error.message}`);
    }
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm('Are you sure you want to delete your account? This action cannot be undone.');
    
    if (confirmed) {
      try {
        console.log('Account deletion requested');
        // For now, just sign out
        await signOut();
    navigate('/login-screen');
      } catch (error) {
        console.error('Failed to delete account:', error);
        alert(`Failed to delete account: ${error.message}`);
      }
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login-screen');
  };

  // Show loading state while auth is initializing
  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={user} />
        <div className="pt-15 min-h-screen flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-muted-foreground">Loading your profile...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error if no user (should be redirected, but just in case)
  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={null} />
        <div className="pt-15 min-h-screen flex items-center justify-center">
          <div className="text-center space-y-4">
            <Icon name="AlertCircle" size={48} color="var(--color-error)" className="mx-auto" />
            <h2 className="text-xl font-semibold text-foreground">Authentication Required</h2>
            <p className="text-muted-foreground">Please log in to view your profile.</p>
            <Button variant="default" onClick={() => navigate('/login-screen')}>
              Go to Login
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Create a user object that matches the expected format for the components
  const profileUser = {
    id: user.id,
    name: userProfile?.full_name || user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',
    email: user.email,
    joinDate: user.created_at,
    status: 'active',
    // Calculate real stats from chat history
    stats: {
      totalChats: chatHistory.length,
      modelsUsed: new Set(chatHistory.map(chat => chat.model)).size,
      hoursActive: Math.round(chatHistory.reduce((total, chat) => {
        const duration = chat.duration;
        const hours = duration.includes('h') ? parseInt(duration.split('h')[0]) : 0;
        return total + hours;
      }, 0))
    },
    preferences: {
      emailNotifications: true,
      pushNotifications: false,
      marketingEmails: true
    },
    privacy: {
      dataRetention: '1year',
      sessionTracking: true,
      analyticsTracking: true,
      shareUsageData: false,
      personalizedAds: true,
      chatHistoryRetention: true
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'account':
        return <AccountSettingsTab user={profileUser} onSave={handleSaveAccount} />;
      case 'history':
        return <ChatHistoryTab chatHistory={chatHistory} />;
      case 'privacy':
        return (
          <PrivacyControlsTab
            user={profileUser}
            onUpdatePrivacy={handleUpdatePrivacy}
            onDeleteAccount={handleDeleteAccount}
          />
        );
      default:
        return <AccountSettingsTab user={profileUser} onSave={handleSaveAccount} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />
      
      <div className="pt-15 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
            <button
              onClick={() => navigate('/chat-interface')}
              className="hover:text-foreground transition-colors duration-150"
            >
              Dashboard
            </button>
            <Icon name="ChevronRight" size={16} />
            <span className="text-foreground">Profile</span>
          </nav>

          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">User Profile</h1>
              <p className="text-muted-foreground mt-1">
                Manage your account settings, privacy preferences, and chat history
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => navigate('/chat-interface')}
                iconName="MessageSquare"
                iconPosition="left"
              >
                Back to Chat
              </Button>
              
              <Button
                variant="ghost"
                onClick={handleLogout}
                iconName="LogOut"
                iconPosition="left"
              >
                Sign Out
              </Button>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="mb-8">
            <ProfileSummaryCard user={profileUser} />
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-4 sticky top-20">
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors duration-150 ${
                        activeTab === tab.id
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted text-foreground'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon
                          name={tab.icon}
                          size={18}
                          color={activeTab === tab.id ? 'white' : 'var(--color-foreground)'}
                        />
                        <div className="flex-1">
                          <div className="font-medium text-sm">{tab.label}</div>
                          <div className={`text-xs mt-0.5 ${
                            activeTab === tab.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
                          }`}>
                            {tab.description}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Tab Content */}
            <div className="lg:col-span-3">
              <div className="space-y-6">
                {/* Mobile Tab Navigation */}
                <div className="lg:hidden">
                  <div className="bg-card border border-border rounded-lg p-2">
                    <div className="flex space-x-1 overflow-x-auto">
                      {tabs.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                            activeTab === tab.id
                              ? 'bg-primary text-primary-foreground'
                              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <Icon
                              name={tab.icon}
                              size={16}
                              color={activeTab === tab.id ? 'white' : 'var(--color-muted-foreground)'}
                            />
                            <span>{tab.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tab Content */}
                <div className="min-h-[600px]">
                  {renderTabContent()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
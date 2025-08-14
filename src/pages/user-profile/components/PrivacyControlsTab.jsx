import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const PrivacyControlsTab = ({ user, onUpdatePrivacy, onDeleteAccount }) => {
  const [privacySettings, setPrivacySettings] = useState({
    dataRetention: user.privacy?.dataRetention || '1year',
    sessionTracking: user.privacy?.sessionTracking || true,
    analyticsTracking: user.privacy?.analyticsTracking || true,
    shareUsageData: user.privacy?.shareUsageData || false,
    personalizedAds: user.privacy?.personalizedAds || true,
    chatHistoryRetention: user.privacy?.chatHistoryRetention || true
  });

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const dataRetentionOptions = [
    { value: '30days', label: '30 Days', description: 'Data will be deleted after 30 days' },
    { value: '6months', label: '6 Months', description: 'Data will be deleted after 6 months' },
    { value: '1year', label: '1 Year', description: 'Data will be deleted after 1 year' },
    { value: 'indefinite', label: 'Keep Indefinitely', description: 'Data will be kept until you delete it' }
  ];

  const handleSettingChange = (setting, value) => {
    setPrivacySettings(prev => ({ ...prev, [setting]: value }));
  };

  const handleSavePrivacy = async () => {
    setIsLoading(true);
    try {
      await onUpdatePrivacy(privacySettings);
    } catch (error) {
      console.error('Failed to update privacy settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmText !== 'DELETE') return;
    
    setIsLoading(true);
    try {
      await onDeleteAccount();
    } catch (error) {
      console.error('Failed to delete account:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportData = () => {
    const userData = {
      profile: user,
      privacySettings,
      exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(userData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `user-data-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Data Retention */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Database" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-foreground">Data Retention</h3>
        </div>
        
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Choose how long we keep your chat history and personal data.
          </p>
          
          <div className="space-y-3">
            {dataRetentionOptions.map((option) => (
              <label key={option.value} className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="dataRetention"
                  value={option.value}
                  checked={privacySettings.dataRetention === option.value}
                  onChange={(e) => handleSettingChange('dataRetention', e.target.value)}
                  className="mt-1 w-4 h-4 text-primary border-border focus:ring-primary"
                />
                <div className="flex-1">
                  <div className="font-medium text-foreground">{option.label}</div>
                  <div className="text-sm text-muted-foreground">{option.description}</div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Tracking Preferences */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Eye" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-foreground">Tracking Preferences</h3>
        </div>
        
        <div className="space-y-4">
          <Checkbox
            label="Session Tracking"
            description="Allow us to track your session for improving user experience"
            checked={privacySettings.sessionTracking}
            onChange={(e) => handleSettingChange('sessionTracking', e.target.checked)}
          />
          
          <Checkbox
            label="Analytics Tracking"
            description="Help us improve our service by sharing anonymous usage analytics"
            checked={privacySettings.analyticsTracking}
            onChange={(e) => handleSettingChange('analyticsTracking', e.target.checked)}
          />
          
          <Checkbox
            label="Share Usage Data"
            description="Allow sharing anonymized usage patterns for research purposes"
            checked={privacySettings.shareUsageData}
            onChange={(e) => handleSettingChange('shareUsageData', e.target.checked)}
          />
          
          <Checkbox
            label="Personalized Advertisements"
            description="Show ads tailored to your interests based on your activity"
            checked={privacySettings.personalizedAds}
            onChange={(e) => handleSettingChange('personalizedAds', e.target.checked)}
          />
          
          <Checkbox
            label="Chat History Retention"
            description="Keep your chat history for future reference and continuity"
            checked={privacySettings.chatHistoryRetention}
            onChange={(e) => handleSettingChange('chatHistoryRetention', e.target.checked)}
          />
        </div>
      </div>

      {/* Data Export */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Download" size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-semibold text-foreground">Data Export</h3>
        </div>
        
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Download a copy of all your data including profile information, chat history, and privacy settings.
          </p>
          
          <Button
            variant="outline"
            onClick={handleExportData}
            iconName="Download"
            iconPosition="left"
          >
            Export My Data
          </Button>
        </div>
      </div>

      {/* Account Deletion */}
      <div className="bg-card border border-error/20 rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Trash2" size={20} color="var(--color-error)" />
          <h3 className="text-lg font-semibold text-error">Delete Account</h3>
        </div>
        
        <div className="space-y-4">
          <div className="bg-error/10 border border-error/20 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={16} color="var(--color-error)" className="mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-error mb-1">Warning: This action cannot be undone</p>
                <p className="text-error/80">
                  Deleting your account will permanently remove all your data, including chat history, 
                  preferences, and profile information.
                </p>
              </div>
            </div>
          </div>
          
          {!showDeleteConfirm ? (
            <Button
              variant="destructive"
              onClick={() => setShowDeleteConfirm(true)}
              iconName="Trash2"
              iconPosition="left"
            >
              Delete My Account
            </Button>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Type "DELETE" to confirm account deletion:
                </label>
                <input
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-error"
                  placeholder="Type DELETE here"
                />
              </div>
              
              <div className="flex space-x-3">
                <Button
                  variant="destructive"
                  onClick={handleDeleteAccount}
                  disabled={deleteConfirmText !== 'DELETE'}
                  loading={isLoading}
                  iconName="Trash2"
                  iconPosition="left"
                >
                  Permanently Delete Account
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    setDeleteConfirmText('');
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Save Privacy Settings */}
      <div className="flex justify-end">
        <Button
          variant="default"
          onClick={handleSavePrivacy}
          loading={isLoading}
          iconName="Save"
          iconPosition="left"
        >
          Save Privacy Settings
        </Button>
      </div>
    </div>
  );
};

export default PrivacyControlsTab;
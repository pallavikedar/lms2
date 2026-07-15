'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bell, Lock, User, Mail, Volume2, Eye, Shield } from 'lucide-react'

type SettingsState = {
  emailNotifications: boolean
  courseReminders: boolean
  soundNotifications: boolean
  privateProfile: boolean
  twoFactorAuth: boolean
}

export default function Settings() {
  const [settings, setSettings] = useState<SettingsState>({
    emailNotifications: true,
    courseReminders: true,
    soundNotifications: false,
    privateProfile: false,
    twoFactorAuth: false,
  })

  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    department: 'Operations',
  })

  const handleSettingChange = (key: keyof SettingsState) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleProfileChange = (key: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const settingItems: { icon: typeof Mail; title: string; description: string; key: keyof SettingsState }[] = [
    {
      icon: Mail,
      title: 'Email Notifications',
      description: 'Receive email updates about course progress and new courses',
      key: 'emailNotifications'
    },
    {
      icon: Bell,
      title: 'Course Reminders',
      description: 'Get reminded about overdue courses and assignments',
      key: 'courseReminders'
    },
    {
      icon: Volume2,
      title: 'Sound Notifications',
      description: 'Play sound when you receive notifications',
      key: 'soundNotifications'
    },
    {
      icon: Eye,
      title: 'Private Profile',
      description: 'Make your progress and achievements private',
      key: 'privateProfile'
    },
    {
      icon: Shield,
      title: 'Two-Factor Authentication',
      description: 'Enhance your account security with 2FA',
      key: 'twoFactorAuth'
    },
  ]

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and learning settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Section */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-xl">
                JD
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">{profileData.firstName} {profileData.lastName}</h2>
                <p className="text-muted-foreground">{profileData.department}</p>
              </div>
            </div>

            {/* Profile Form */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                  <input
                    type="text"
                    value={profileData.firstName}
                    onChange={(e) => handleProfileChange('firstName', e.target.value)}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:border-accent outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                  <input
                    type="text"
                    value={profileData.lastName}
                    onChange={(e) => handleProfileChange('lastName', e.target.value)}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:border-accent outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleProfileChange('email', e.target.value)}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:border-accent outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => handleProfileChange('phone', e.target.value)}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:border-accent outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Department</label>
                <input
                  type="text"
                  value={profileData.department}
                  onChange={(e) => handleProfileChange('department', e.target.value)}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:border-accent outline-none transition-colors"
                />
              </div>

              <Button className="w-full bg-accent hover:bg-accent/90 mt-4">
                Save Profile
              </Button>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Notifications & Privacy</h2>
            <div className="space-y-4">
              {settingItems.map(item => {
                const Icon = item.icon
                return (
                  <div 
                    key={item.key}
                    className="flex items-start justify-between p-4 bg-background rounded-lg hover:border-border transition-colors border border-border"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      <Icon className="w-5 h-5 text-accent mt-1" />
                      <div>
                        <h3 className="font-medium text-foreground">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleSettingChange(item.key)}
                      className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors flex-shrink-0 ${
                        settings[item.key]
                          ? 'bg-accent'
                          : 'bg-muted'
                      }`}
                    >
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-background transition-transform ${
                          settings[item.key]
                            ? 'translate-x-7'
                            : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Password Security */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-accent" />
              Security
            </h3>
            <Button variant="outline" className="w-full mb-3">
              Change Password
            </Button>
            <Button variant="outline" className="w-full">
              Reset Session
            </Button>
          </div>

          {/* Help & Support */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <h3 className="font-bold text-foreground mb-4">Need Help?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Contact our support team for assistance with account or learning issues.
            </p>
            <Button variant="outline" className="w-full">
              Contact Support
            </Button>
          </div>

          {/* About */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-bold text-foreground mb-3">About</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div>
                <p className="font-medium text-foreground">Version</p>
                <p>1.0.0</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Last Updated</p>
                <p>{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

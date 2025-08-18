
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';

export default function SettingsPage() {
    const { toast } = useToast();
    const [theme, setTheme] = React.useState('light');
    const [accentColor, setAccentColor] = React.useState('#2563eb'); // Default to blue
    const [emailNotifications, setEmailNotifications] = React.useState(true);
    const [monthlyReports, setMonthlyReports] = React.useState(false);
    const [pushNotifications, setPushNotifications] = React.useState(false);

    React.useEffect(() => {
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(theme);
    }, [theme]);
    
    React.useEffect(() => {
        // This is a simplified way to change the primary color.
        // A real implementation would be more robust.
        document.documentElement.style.setProperty('--primary', accentColor);
    }, [accentColor]);


    const handlePasswordChange = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: 'Password Updated',
            description: 'Your password has been changed successfully.',
        });
    }

    const handleNotificationChange = (type: string, value: boolean) => {
        let title = '';
        if (type === 'email') {
            setEmailNotifications(value);
            title = `Email notifications ${value ? 'enabled' : 'disabled'}.`;
        } else if (type === 'reports') {
            setMonthlyReports(value);
            title = `Monthly reports ${value ? 'enabled' : 'disabled'}.`
        }
        toast({
            title: 'Settings Updated',
            description: title,
        });
    }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">Settings</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Customize the look and feel of the application.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label>Theme</Label>
                 <RadioGroup value={theme} onValueChange={setTheme} className="flex space-x-4">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="light" id="r1" />
                        <Label htmlFor="r1">Light</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="dark" id="r2" />
                        <Label htmlFor="r2">Dark</Label>
                    </div>
                     <div className="flex items-center space-x-2">
                        <RadioGroupItem value="system" id="r3" />
                        <Label htmlFor="r3">System</Label>
                    </div>
                </RadioGroup>
            </div>
            <div className="space-y-2">
                <Label>Accent Color</Label>
                <div className="flex items-center gap-4">
                    <Input type="color" value={accentColor} onChange={e => setAccentColor(e.target.value)} className="w-16 p-1"/>
                    <span className="text-sm text-muted-foreground">Select your preferred accent color.</span>
                </div>
            </div>
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>
            Update your personal information and manage your password.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                 <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Admin User" />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue="admin@baraka.com" />
                </div>
            </div>
            <Separator />
             <form onSubmit={handlePasswordChange} className="space-y-4">
                <p className="font-medium text-card-foreground">Change Password</p>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                     <div className="grid gap-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" />
                    </div>
                </div>
                <Button type="submit">Update Password</Button>
            </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
                Manage how you receive notifications from the system.
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive important updates via email.</p>
                </div>
                <Switch checked={emailNotifications} onCheckedChange={(value) => handleNotificationChange('email', value)} />
            </div>
             <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <p className="font-medium">Monthly Reports</p>
                    <p className="text-sm text-muted-foreground">Get monthly summary reports delivered to your inbox.</p>
                </div>
                <Switch checked={monthlyReports} onCheckedChange={(value) => handleNotificationChange('reports', value)} />
            </div>
             <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Enable browser push notifications for real-time alerts.</p>
                </div>
                <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} disabled />
            </div>
        </CardContent>
      </Card>
      
    </div>
  );
}

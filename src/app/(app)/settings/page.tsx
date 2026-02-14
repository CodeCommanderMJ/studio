import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Trash2 } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-foreground">
          Settings
        </h1>
        <p className="text-lg text-muted-foreground">
          Manage your account and preferences.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Profile</CardTitle>
          <CardDescription>Update your personal information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue="Jane Doe" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="jane.doe@example.com" />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Consent & Sharing</CardTitle>
          <CardDescription>
            Grant or revoke access for your partners or parents to view your cycle data.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-medium">John Doe (Partner)</p>
                <p className="text-sm text-muted-foreground">john.doe@example.com</p>
              </div>
              <div className="flex items-center gap-4">
                <Switch id="consent-john" defaultChecked />
                <Button variant="ghost" size="icon">
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
               <div>
                <p className="font-medium">Mary Smith (Parent)</p>
                <p className="text-sm text-muted-foreground">mary.smith@example.com</p>
              </div>
              <div className="flex items-center gap-4">
                <Switch id="consent-mary" />
                <Button variant="ghost" size="icon">
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
          </div>
          <Separator className="my-4" />
          <div>
            <Label htmlFor="invite-email" className="font-medium">Invite a new person</Label>
            <div className="mt-2 flex gap-2">
              <Input id="invite-email" type="email" placeholder="new.partner@example.com" />
              <Button>Send Invite</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Notifications</CardTitle>
          <CardDescription>Manage how you receive alerts.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="period-reminder" className="flex flex-col gap-1">
              <span>Period Reminders</span>
              <span className="font-normal leading-snug text-muted-foreground">
                Get notified before your period starts.
              </span>
            </Label>
            <Switch id="period-reminder" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="fertile-window-reminder" className="flex flex-col gap-1">
              <span>Fertile Window Alerts</span>
              <span className="font-normal leading-snug text-muted-foreground">
                Receive alerts when your fertile window begins.
              </span>
            </Label>
            <Switch id="fertile-window-reminder" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

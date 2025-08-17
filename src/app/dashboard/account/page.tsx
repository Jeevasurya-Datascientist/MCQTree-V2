import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Upload } from "lucide-react";

const activityLogs = [
  { action: 'Logged in', ip: '192.168.1.1', date: '2024-07-20 10:30 AM' },
  { action: 'Created test "Algebra Basics"', ip: '192.168.1.1', date: '2024-07-20 09:15 AM' },
  { action: 'Updated profile picture', ip: '192.168.1.1', date: '2024-07-19 03:45 PM' },
  { action: 'Reset password', ip: '192.168.1.1', date: '2024-07-19 03:40 PM' },
];

export default function AccountPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-3xl font-bold">Account Settings</h1>
                <p className="text-muted-foreground">Manage your profile, security, and preferences.</p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>Update your personal details and profile picture.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-6">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src="https://placehold.co/100x100.png" alt="User avatar" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                             <Label htmlFor="picture">Profile Picture</Label>
                             <div className="flex items-center gap-2 mt-2">
                                <Input id="picture" type="file" className="flex-1"/>
                                <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> Upload</Button>
                            </div>
                        </div>
                    </div>
                     <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" defaultValue="Jane Doe" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input id="email" type="email" defaultValue="jane.doe@example.com" disabled />
                        </div>
                     </div>
                     <div className="flex justify-end">
                        <Button>Save Changes</Button>
                     </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Security</CardTitle>
                    <CardDescription>Manage your password and account security settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label>Change Password</Label>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <Input type="password" placeholder="Current Password"/>
                            <Input type="password" placeholder="New Password"/>
                            <Input type="password" placeholder="Confirm New Password"/>
                        </div>
                    </div>
                     <div className="flex justify-end">
                        <Button>Update Password</Button>
                     </div>
                    <Separator />
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <h4 className="font-medium">Multi-Factor Authentication (MFA)</h4>
                            <p className="text-sm text-muted-foreground">
                                Add an extra layer of security to your account.
                            </p>
                        </div>
                        <Switch id="mfa-switch" />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>User Activity</CardTitle>
                    <CardDescription>A log of recent activities on your account.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Action</TableHead>
                                <TableHead>IP Address</TableHead>
                                <TableHead>Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {activityLogs.map((log, index) => (
                                <TableRow key={index}>
                                    <TableCell>{log.action}</TableCell>
                                    <TableCell>{log.ip}</TableCell>
                                    <TableCell>{log.date}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}

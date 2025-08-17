import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import {
  BarChart,
  Bell,
  HardDrive,
  PlusCircle,
  CreditCard,
  Download,
} from 'lucide-react';
import Link from 'next/link';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const chartData = [
  { date: '2024-07-01', score: 85 },
  { date: '2024-07-02', score: 92 },
  { date: '2024-07-03', score: 78 },
  { date: '2024-07-04', score: 88 },
  { date: '2024-07-05', score: 95 },
  { date: '2024-07-06', score: 81 },
  { date: '2024-07-07', score: 90 },
];

const chartConfig = {
  score: {
    label: 'Score',
    color: 'hsl(var(--primary))',
  },
};

const notifications = [
    { user: 'Alex Johnson', action: 'completed the "Algebra Basics" test.', time: '5m ago', avatar: 'AJ' },
    { user: 'Maria Garcia', action: 'started the "Calculus I" test.', time: '12m ago', avatar: 'MG' },
    { user: 'System Update', action: 'Paraphrase detection model was updated.', time: '1h ago', avatar: 'SU' },
    { user: 'Samantha Lee', action: 'achieved 100% on "Physics 101".', time: '3h ago', avatar: 'SL' },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Welcome, Teacher!
          </h1>
          <p className="text-muted-foreground">
            Here&apos;s a snapshot of your testing activities.
          </p>
        </div>
        <Link href="/dashboard/create">
          <Button size="lg" className="hidden md:flex">
            <PlusCircle className="mr-2" />
            Create Test
          </Button>
        </Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Test Performance</CardTitle>
              <CardDescription>Average scores from the last 7 days.</CardDescription>
            </div>
            <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
            </Button>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}/>
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                  <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar dataKey="score" fill="var(--color-score)" radius={8} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell />
              Recent Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {notifications.map((notification, index) => (
                <div key={index} className="flex items-start gap-4">
                    <Avatar>
                        <AvatarFallback>{notification.avatar}</AvatarFallback>
                    </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold">{notification.user}</span> {notification.action}
                    </p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">View All Notifications</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard />
              Billing Plan
            </CardTitle>
            <CardDescription>Your current subscription status.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Current Plan</p>
                <p className="font-headline text-3xl font-bold">Teacher</p>
              </div>
              <p className="text-sm text-muted-foreground">Renews on Aug 1, 2024</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">Manage Plan</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HardDrive />
              Storage Usage
            </CardTitle>
            <CardDescription>Space used for tests and documents.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <p>Used: 4.2 GB</p>
                <p>Total: 10 GB</p>
              </div>
              <div className="h-2 w-full rounded-full bg-secondary">
                  <div className="h-2 rounded-full bg-primary" style={{width: '42%'}}></div>
              </div>
            </div>
          </CardContent>
           <CardFooter>
            <Button variant="outline" className="w-full">Increase Storage</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

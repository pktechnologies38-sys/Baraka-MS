import {
  Activity,
  Briefcase,
  Handshake,
  MessageSquare,
  Users,
  ArrowUpRight,
} from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { GenderChart } from '@/components/gender-chart';
import { SponsorshipChart } from '@/components/sponsorship-chart';

const kpiData = [
  {
    title: 'Sponsored Students',
    value: '1,254',
    change: '+12.5%',
    icon: Users,
  },
  { title: 'Sponsors', value: '320', change: '+8.1%', icon: Handshake },
  { title: 'Active Projects', value: '12', change: '+2', icon: Briefcase },
  {
    title: 'Outstanding Messages',
    value: '45',
    change: '-3.2%',
    icon: MessageSquare,
  },
];

const recentActivities = [
  {
    activity: 'Computer Literacy Class',
    category: 'Education',
    participants: 25,
    status: 'Completed',
  },
  {
    activity: 'Girls Empowerment Club',
    category: 'Club',
    participants: 32,
    status: 'Completed',
  },
  {
    activity: 'Library Reading Hour',
    category: 'Library',
    participants: 18,
    status: 'Completed',
  },
  {
    activity: 'Youth Soccer Practice',
    category: 'Sports',
    participants: 40,
    status: 'Ongoing',
  },
  {
    activity: 'Borehole Construction',
    category: 'Operations',
    participants: 0,
    status: 'Ongoing',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="text-xs text-muted-foreground">{kpi.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-7">
        <div className="col-span-1 lg:col-span-4">
          <SponsorshipChart />
        </div>
        <div className="col-span-1 lg:col-span-3">
          <GenderChart />
        </div>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center">
          <div className="grid gap-2">
            <CardTitle>Recent Activities & Projects</CardTitle>
            <CardDescription>
              A log of the latest learning center activities and operations projects.
            </CardDescription>
          </div>
          <Button asChild size="sm" className="ml-auto gap-1">
            <Link href="#">
              View All
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Activity/Project</TableHead>
                <TableHead className="hidden sm:table-cell">Category</TableHead>
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead className="text-right">Participants</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivities.map((activity) => (
                <TableRow key={activity.activity}>
                  <TableCell>
                    <div className="font-medium">{activity.activity}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {activity.category}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge className="text-xs" variant={activity.status === 'Completed' ? 'default' : 'secondary'}>
                      {activity.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {activity.participants > 0 ? activity.participants : '-'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

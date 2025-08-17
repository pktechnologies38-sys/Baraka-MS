
'use client';

import {
  BookOpen,
  Calendar,
  Filter,
  MoreHorizontal,
  PlusCircle,
  Search,
  Upload,
  Users,
  MapPin,
  TrendingUp,
} from 'lucide-react';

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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

const kpiData = [
  { title: 'Total Activities', value: '5', icon: BookOpen, color: 'text-blue-500', bgColor: 'bg-blue-100' },
  { title: 'Total Participants', value: '180', icon: Users, color: 'text-green-500', bgColor: 'bg-green-100' },
  { title: 'Schools Reached', value: '5', icon: MapPin, color: 'text-purple-500', bgColor: 'bg-purple-100' },
  { title: 'This Week', value: '2', icon: Calendar, color: 'text-yellow-500', bgColor: 'bg-yellow-100' },
];

const activities = [
    {
    title: 'Environmental Club Meeting',
    school: 'Kabwe Primary School',
    category: 'Club',
    categoryColor: 'bg-green-100 text-green-800',
    date: '15 Jan 2024',
    description: 'Weekly environmental club meeting focusing on recycling and waste management',
    participants: 0,
    icon: Users,
  },
  {
    title: 'Computer Skills Workshop',
    school: 'Lusaka Secondary School',
    category: 'Workshop',
    categoryColor: 'bg-purple-100 text-purple-800',
    date: '14 Jan 2024',
    description: 'Introduction to basic computer skills and internet safety',
    participants: 34,
    icon: TrendingUp,
  },
   {
    title: 'Library Reading Hour',
    school: 'Chingola Primary School',
    category: 'Library',
    categoryColor: 'bg-blue-100 text-blue-800',
    date: '12 Jan 2024',
    description: 'A dedicated hour for students to read and borrow books.',
    participants: 18,
    icon: BookOpen,
  },
  {
    title: 'Youth Soccer Practice',
    school: 'Ndola Sports Complex',
    category: 'Sports',
    categoryColor: 'bg-orange-100 text-orange-800',
    date: '11 Jan 2024',
    description: 'Weekly soccer practice for the youth team.',
    participants: 40,
    icon: Users,
  },
];

export default function ActivitiesPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold md:text-3xl">Learning Activities</h1>
          <p className="text-muted-foreground">Track and manage learning centre activities and participation</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="h-4 w-4" />
            Export
          </Button>
          <Button>
            <PlusCircle className="h-4 w-4" />
            Add Activity
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
               <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${kpi.bgColor} ${kpi.color}`}>
                <kpi.icon className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{kpi.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search activities by title, school, or description..." className="pl-8 w-full"/>
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>
      
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        {activities.map((item, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <Checkbox id={`activity-${index}`} className="mt-1"/>
                   <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                        <item.icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="grid gap-1">
                        <p className="font-semibold">{item.title}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{item.school}</span>
                        </div>
                    </div>
                   </div>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>View Participants</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-1 gap-4">
              <div className="flex items-center justify-between text-sm">
                <Badge variant="secondary" className={item.categoryColor}>{item.category}</Badge>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{item.date}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground flex-1">{item.description}</p>
              {item.participants > 0 && (
                 <div className="flex items-center gap-2 text-sm font-medium">
                  <Users className="h-4 w-4" />
                  <span>{item.participants} participants</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

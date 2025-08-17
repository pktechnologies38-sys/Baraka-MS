
'use client';

import {
  Calendar as CalendarIcon,
  Download,
  FileText,
  FileSpreadsheet,
  BarChart,
  Users,
  Heart,
  Home,
  TrendingUp,
  PieChartIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { addDays, format } from 'date-fns';
import * as React from 'react';
import { GenderChart } from '@/components/gender-chart';
import { SponsorshipChart } from '@/components/sponsorship-chart';

const kpiData = [
  {
    title: 'Total Activities',
    value: '89',
    change: '+12.5% vs last period',
    changeColor: 'text-green-600',
    icon: BarChart,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    title: 'Total Participants',
    value: '4,890',
    subtext: 'Avg: 55 per activity',
    icon: Users,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    title: 'Active Sponsors',
    value: '147',
    subtext: '523 students sponsored',
    icon: Heart,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    title: 'Schools Reached',
    value: '24',
    subtext: '8 active projects',
    icon: Home,
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
  },
];

export default function ReportsPage() {
  const [date, setDate] = React.useState({
    from: new Date(2025, 6, 18),
    to: addDays(new Date(2025, 6, 18), 30),
  });

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold md:text-3xl">Reports</h1>
        <p className="text-muted-foreground">
          Generate and export analytical reports
        </p>
      </div>
      <Tabs defaultValue="analytics">
        <TabsList>
          <TabsTrigger value="analytics">Analytics Dashboard</TabsTrigger>
          <TabsTrigger value="builder">Report Builder</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="analytics" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="grid gap-1">
                  <CardTitle className="text-xl">Analytics Dashboard</CardTitle>
                  <CardDescription>
                    Comprehensive insights into activities, participation, and
                    organizational performance
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="destructive" className="gap-2 bg-red-600 hover:bg-red-700">
                    <FileText className="h-4 w-4" />
                    PDF
                  </Button>
                  <Button className="gap-2 bg-green-600 hover:bg-green-700">
                    <FileSpreadsheet className="h-4 w-4" />
                    Excel
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap items-center gap-4 rounded-lg border bg-secondary/50 p-4">
                <span className="text-sm font-medium">Date Range:</span>
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="ghost" size="sm" className="bg-background">Week</Button>
                  <Button variant="default" size="sm">Month</Button>
                  <Button variant="ghost" size="sm" className="bg-background">Quarter</Button>
                  <Button variant="ghost" size="sm" className="bg-background">Year</Button>
                </div>
                <div className="flex items-center gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        id="date"
                        variant={'outline'}
                        className={cn(
                          'w-[180px] justify-start text-left font-normal bg-background',
                          !date && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date?.from ? (
                          format(date.from, 'dd/MM/yyyy')
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        initialFocus
                        mode="single"
                        selected={date.from}
                        onSelect={(d) => setDate({ ...date, from: d! })}
                        numberOfMonths={1}
                      />
                    </PopoverContent>
                  </Popover>
                  <span className="text-muted-foreground">to</span>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        id="date-to"
                        variant={'outline'}
                        className={cn(
                          'w-[180px] justify-start text-left font-normal bg-background',
                          !date && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date?.to ? (
                          format(date.to, 'dd/MM/yyyy')
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        initialFocus
                        mode="single"
                        selected={date.to}
                        onSelect={(d) => setDate({ ...date, to: d! })}
                        numberOfMonths={1}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {kpiData.map((kpi) => (
                  <Card key={kpi.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        {kpi.title}
                      </CardTitle>
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${kpi.iconBg} ${kpi.iconColor}`}
                      >
                        <kpi.icon className="h-5 w-5" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold">{kpi.value}</div>
                      {kpi.change && (
                        <p className={`text-xs ${kpi.changeColor}`}>
                          {kpi.change}
                        </p>
                      )}
                      {kpi.subtext && (
                        <p className="text-xs text-muted-foreground">
                          {kpi.subtext}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                 <Card>
                    <CardHeader>
                      <CardTitle>Participation Trends</CardTitle>
                      <CardDescription>
                        Participant numbers over the selected period.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <SponsorshipChart />
                    </CardContent>
                  </Card>
                 <Card>
                    <CardHeader>
                      <CardTitle>Gender Distribution</CardTitle>
                      <CardDescription>
                        Participant breakdown by gender.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <GenderChart />
                    </CardContent>
                  </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="builder">
          <Card>
            <CardHeader>
              <CardTitle>Report Builder</CardTitle>
              <CardDescription>
                This section is under construction. Create custom reports by selecting data points and filters.
              </CardDescription>
            </CardHeader>
            <CardContent>
               <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
                <p className="text-muted-foreground">Report builder tools will be available here.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
         <TabsContent value="scheduled">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>
                This section is under construction. Manage automated reports delivered to your inbox.
              </CardDescription>
            </CardHeader>
            <CardContent>
               <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
                <p className="text-muted-foreground">Scheduled reports management will be here.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

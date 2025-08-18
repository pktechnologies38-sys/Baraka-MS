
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
  PlusCircle,
  MoreHorizontal,
  Trash2,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { addDays, format, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear } from 'date-fns';
import * as React from 'react';
import { GenderChart } from '@/components/gender-chart';
import { SponsorshipChart } from '@/components/sponsorship-chart';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';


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

const reportColumns = {
  activities: ['Activity Name', 'School', 'Category', 'Date', 'Participants'],
  students: ['Student Name', 'Sponsorship Status', 'School', 'Grade'],
  sponsors: ['Sponsor Name', 'Sponsored Students', 'Join Date', 'Total Donated'],
};

const sampleData = {
    activities: [
        { 'Activity Name': 'Computer Literacy Class', School: 'Kabwe Primary', Category: 'Education', Date: '2024-07-15', Participants: 25 },
        { 'Activity Name': 'Youth Soccer Practice', School: 'Ndola Sports Complex', Category: 'Sports', Date: '2024-07-14', Participants: 40 },
    ],
    students: [
        { 'Student Name': 'Amina Zulu', 'Sponsorship Status': 'Sponsored', School: 'Kabwe Primary', Grade: 5 },
        { 'Student Name': 'Bwalya Chanda', 'Sponsorship Status': 'Unsponsored', School: 'Lusaka Secondary', Grade: 9 },
    ],
    sponsors: [
        { 'Sponsor Name': 'John Doe', 'Sponsored Students': 2, 'Join Date': '2023-01-15', 'Total Donated': 'K5,000' },
        { 'Sponsor Name': 'The Gates Foundation', 'Sponsored Students': 15, 'Join Date': '2021-02-28', 'Total Donated': 'K1,000,000' },
    ]
}

const scheduledReports = [
    { id: 1, name: "Weekly Activity Summary", frequency: "Weekly", recipients: "admins@baraka.com", nextRun: "25 Jul 2024" },
    { id: 2, name: "Monthly Sponsorship Report", frequency: "Monthly", recipients: "sponsors@baraka.com", nextRun: "01 Aug 2024" },
    { id: 3, name: "Quarterly Financial Overview", frequency: "Quarterly", recipients: "board@baraka.com", nextRun: "15 Sep 2024" }
]

const sponsorshipData = [
  { month: 'January', sponsored: 18, new: 5 },
  { month: 'February', sponsored: 20, new: 7 },
  { month: 'March', sponsored: 22, new: 6 },
  { month: 'April', sponsored: 27, new: 10 },
  { month: 'May', sponsored: 25, new: 8 },
  { month: 'June', sponsored: 32, new: 12 },
];

const genderData = [
  { gender: 'Female', count: 275 },
  { gender: 'Male', count: 200 },
];

export default function ReportsPage() {
  const [dateRange, setDateRange] = React.useState({
    from: startOfMonth(new Date()),
    to: endOfMonth(new Date()),
  });
  const [activePreset, setActivePreset] = React.useState('Month');
  const { toast } = useToast();
  
  const [dataSource, setDataSource] = React.useState('activities');
  const [selectedColumns, setSelectedColumns] = React.useState<string[]>([]);
  
  React.useEffect(() => {
    // Reset selected columns when data source changes
    setSelectedColumns([]);
  }, [dataSource]);

  const handleDatePreset = (preset: string) => {
      setActivePreset(preset);
      const now = new Date();
      switch(preset) {
          case 'Week':
              setDateRange({ from: startOfWeek(now), to: endOfWeek(now) });
              break;
          case 'Month':
              setDateRange({ from: startOfMonth(now), to: endOfMonth(now) });
              break;
          case 'Quarter':
              const quarter = Math.floor(now.getMonth() / 3);
              const startOfQuarter = new Date(now.getFullYear(), quarter * 3, 1);
              const endOfQuarter = new Date(startOfQuarter.getFullYear(), startOfQuarter.getMonth() + 3, 0);
              setDateRange({ from: startOfQuarter, to: endOfQuarter });
              break;
          case 'Year':
              setDateRange({ from: startOfYear(now), to: endOfYear(now) });
              break;
      }
  }

  const handleExport = (type: 'PDF' | 'Excel') => {
    toast({
      title: `${type} Export Started`,
      description: `Your report is being generated and will be downloaded shortly.`,
    });

    if (type === 'PDF') {
      const doc = new jsPDF();
      
      doc.setFontSize(18);
      doc.text('Analytics Report', 14, 22);
      doc.setFontSize(11);
      doc.setTextColor(100);
      const dateString = `Date Range: ${format(dateRange.from, 'dd/MM/yyyy')} - ${format(dateRange.to, 'dd/MM/yyyy')}`;
      doc.text(dateString, 14, 30);

      autoTable(doc, {
        startY: 40,
        head: [['Metric', 'Value']],
        body: kpiData.map(kpi => [kpi.title, kpi.value]),
        theme: 'striped',
        headStyles: { fillColor: [37, 99, 235] },
      });

      autoTable(doc, {
        startY: (doc as any).lastAutoTable.finalY + 10,
        head: [['Month', 'Total Sponsored', 'New Sponsors']],
        body: sponsorshipData.map(d => [d.month, d.sponsored, d.new]),
        theme: 'striped',
        headStyles: { fillColor: [37, 99, 235] },
      });

      autoTable(doc, {
        startY: (doc as any).lastAutoTable.finalY + 10,
        head: [['Gender', 'Count']],
        body: genderData.map(d => [d.gender, d.count]),
        theme: 'striped',
        headStyles: { fillColor: [37, 99, 235] },
      });

      doc.save('analytics-report.pdf');
    } else if (type === 'Excel') {
      const wb = XLSX.utils.book_new();

      const kpiSheet = XLSX.utils.json_to_sheet(kpiData.map(kpi => ({ Metric: kpi.title, Value: kpi.value, Change: kpi.change, Subtext: kpi.subtext })));
      XLSX.utils.book_append_sheet(wb, kpiSheet, 'KPIs');

      const sponsorshipSheet = XLSX.utils.json_to_sheet(sponsorshipData);
      XLSX.utils.book_append_sheet(wb, sponsorshipSheet, 'Sponsorship Trends');
      
      const genderSheet = XLSX.utils.json_to_sheet(genderData);
      XLSX.utils.book_append_sheet(wb, genderSheet, 'Gender Distribution');
      
      XLSX.writeFile(wb, 'analytics-report.xlsx');
    }
  }

  const handleGenerateReport = () => {
    if (selectedColumns.length === 0) {
        toast({
            variant: 'destructive',
            title: 'No Columns Selected',
            description: 'Please select at least one column to include in the report.'
        });
        return;
    }
    
    toast({
        title: 'Report Generation Started',
        description: `Your custom ${dataSource} report is being downloaded.`
    });

    const dataToExport = sampleData[dataSource as keyof typeof sampleData].map(row => {
        const newRow: { [key: string]: any } = {};
        selectedColumns.forEach(col => {
            if (row.hasOwnProperty(col)) {
                newRow[col] = (row as any)[col];
            }
        });
        return newRow;
    });

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(dataToExport);
    XLSX.utils.book_append_sheet(wb, ws, `Custom ${dataSource} Report`);
    XLSX.writeFile(wb, `custom_${dataSource}_report.xlsx`);
  }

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
                  <Button variant="destructive" className="gap-2 bg-red-600 hover:bg-red-700" onClick={() => handleExport('PDF')}>
                    <FileText className="h-4 w-4" />
                    PDF
                  </Button>
                  <Button className="gap-2 bg-green-600 hover:bg-green-700" onClick={() => handleExport('Excel')}>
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
                  {['Week', 'Month', 'Quarter', 'Year'].map(preset => (
                     <Button key={preset} variant={activePreset === preset ? 'default' : 'ghost'} size="sm" onClick={() => handleDatePreset(preset)} className={activePreset !== preset ? 'bg-background' : ''}>
                        {preset}
                    </Button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        id="date"
                        variant={'outline'}
                        className={cn(
                          'w-[180px] justify-start text-left font-normal bg-background',
                          !dateRange.from && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.from ? (
                          format(dateRange.from, 'dd/MM/yyyy')
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        initialFocus
                        mode="single"
                        selected={dateRange.from}
                        onSelect={(d) => { setDateRange({ ...dateRange, from: d! }); setActivePreset(''); }}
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
                          !dateRange.to && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.to ? (
                          format(dateRange.to, 'dd/MM/yyyy')
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        initialFocus
                        mode="single"
                        selected={dateRange.to}
                        onSelect={(d) => { setDateRange({ ...dateRange, to: d! }); setActivePreset(''); }}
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
        <TabsContent value="builder" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Report Builder</CardTitle>
              <CardDescription>
                Create custom reports by selecting data points and filters.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                    <div className="grid gap-2">
                        <Label htmlFor="data-source">Data Source</Label>
                        <Select value={dataSource} onValueChange={setDataSource}>
                            <SelectTrigger id="data-source">
                                <SelectValue placeholder="Select data source" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="activities">Activities</SelectItem>
                                <SelectItem value="students">Students</SelectItem>
                                <SelectItem value="sponsors">Sponsors</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="grid gap-2">
                    <Label>Columns</Label>
                    <div className="grid grid-cols-2 gap-4 rounded-lg border p-4 md:grid-cols-4">
                        {reportColumns[dataSource as keyof typeof reportColumns].map(col => (
                            <div key={col} className="flex items-center gap-2">
                                <Checkbox id={col} 
                                    checked={selectedColumns.includes(col)}
                                    onCheckedChange={(checked) => {
                                        if(checked) {
                                            setSelectedColumns([...selectedColumns, col]);
                                        } else {
                                            setSelectedColumns(selectedColumns.filter(c => c !== col));
                                        }
                                }}/>
                                <Label htmlFor={col} className="font-normal">{col}</Label>
                            </div>
                        ))}
                    </div>
                </div>

                 <div className="grid gap-2">
                    <Label>Filters</Label>
                    <div className="rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Date range and other filters will be available here.</p>
                    </div>
                 </div>

            </CardContent>
            <CardFooter>
                 <Button onClick={handleGenerateReport}>
                    <Download className="mr-2 h-4 w-4" />
                    Generate Report
                </Button>
            </CardFooter>
          </Card>
        </TabsContent>
         <TabsContent value="scheduled" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Scheduled Reports</CardTitle>
                <CardDescription>
                  Manage automated reports delivered to your inbox.
                </CardDescription>
              </div>
               <Dialog>
                <DialogTrigger asChild>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Schedule Report
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Schedule New Report</DialogTitle>
                        <DialogDescription>Configure a new automated report.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="report-name">Report Name</Label>
                            <Input id="report-name" placeholder="e.g. Weekly Admin Summary" />
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="report-type">Report Type</Label>
                            <Select>
                                <SelectTrigger id="report-type">
                                    <SelectValue placeholder="Select a report type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="activity-summary">Activity Summary</SelectItem>
                                    <SelectItem value="sponsorship-overview">Sponsorship Overview</SelectItem>
                                    <SelectItem value="student-participation">Student Participation</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="frequency">Frequency</Label>
                            <Select>
                                <SelectTrigger id="frequency">
                                    <SelectValue placeholder="Select frequency" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="daily">Daily</SelectItem>
                                    <SelectItem value="weekly">Weekly</SelectItem>
                                    <SelectItem value="monthly">Monthly</SelectItem>
                                    <SelectItem value="quarterly">Quarterly</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="recipients">Recipients</Label>
                            <Input id="recipients" placeholder="Enter emails, separated by commas" />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit">Save Schedule</Button>
                    </DialogFooter>
                </DialogContent>
               </Dialog>
            </CardHeader>
            <CardContent>
               <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Report Name</TableHead>
                        <TableHead>Frequency</TableHead>
                        <TableHead>Recipients</TableHead>
                        <TableHead>Next Run</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {scheduledReports.map(report => (
                        <TableRow key={report.id}>
                            <TableCell className="font-medium">{report.name}</TableCell>
                            <TableCell>{report.frequency}</TableCell>
                            <TableCell>{report.recipients}</TableCell>
                            <TableCell>{report.nextRun}</TableCell>
                            <TableCell className="text-right">
                               <AlertDialog>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>Edit</DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <Send className="mr-2 h-4 w-4" />
                                            Run Now
                                        </DropdownMenuItem>
                                        <AlertDialogTrigger asChild>
                                            <DropdownMenuItem className="text-red-600">
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Delete
                                            </DropdownMenuItem>
                                        </AlertDialogTrigger>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action will permanently delete the scheduled report for "{report.name}".
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction>Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                               </AlertDialog>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
               </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

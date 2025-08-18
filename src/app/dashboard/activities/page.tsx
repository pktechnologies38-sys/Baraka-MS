
'use client';

import * as React from 'react';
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
  Trash2,
  FileText,
  FileSpreadsheet,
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
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';


const kpiData = [
  { title: 'Total Activities', value: '5', icon: BookOpen, color: 'text-blue-500', bgColor: 'bg-blue-100' },
  { title: 'Total Participants', value: '180', icon: Users, color: 'text-green-500', bgColor: 'bg-green-100' },
  { title: 'Schools Reached', value: '5', icon: MapPin, color: 'text-purple-500', bgColor: 'bg-purple-100' },
  { title: 'This Week', value: '2', icon: Calendar, color: 'text-yellow-500', bgColor: 'bg-yellow-100' },
];

const initialActivities = [
    {
    id: 1,
    title: 'Environmental Club Meeting',
    school: 'Kabwe Primary School',
    category: 'Club',
    categoryColor: 'bg-green-100 text-green-800',
    date: '2024-01-15',
    description: 'Weekly environmental club meeting focusing on recycling and waste management',
    facilitator: 'Admin User',
    children: { boys: 10, girls: 15 },
    teachers: { male: 1, female: 1 },
    adults: { male: 1, female: 2 },
    grades: '4-6',
    icon: Users,
  },
  {
    id: 2,
    title: 'Computer Skills Workshop',
    school: 'Lusaka Secondary School',
    category: 'Workshop',
    categoryColor: 'bg-purple-100 text-purple-800',
    date: '2024-01-14',
    description: 'Introduction to basic computer skills and internet safety',
    facilitator: 'Jane Doe',
    children: { boys: 15, girls: 15 },
    teachers: { male: 1, female: 3 },
    adults: { male: 0, female: 0 },
    grades: '10-12',
    icon: TrendingUp,
  },
   {
    id: 3,
    title: 'Library Reading Hour',
    school: 'Chingola Primary School',
    category: 'Library',
    categoryColor: 'bg-blue-100 text-blue-800',
    date: '2024-01-12',
    description: 'A dedicated hour for students to read and borrow books.',
    facilitator: 'John Phiri',
    children: { boys: 8, girls: 10 },
    teachers: { male: 0, female: 1 },
    adults: { male: 0, female: 0 },
    grades: '1-7',
    icon: BookOpen,
  },
  {
    id: 4,
    title: 'Youth Soccer Practice',
    school: 'Ndola Sports Complex',
    category: 'Sports',
    categoryColor: 'bg-orange-100 text-orange-800',
    date: '2024-01-11',
    description: 'Weekly soccer practice for the youth team.',
    facilitator: 'Coach Banda',
    children: { boys: 25, girls: 15 },
    teachers: { male: 0, female: 0 },
    adults: { male: 2, female: 0 },
    grades: 'U-15',
    icon: Users,
  },
];

type Activity = (typeof initialActivities)[0];

function ActivityForm({ activity, onSave, onCancel }: { activity?: Activity | null, onSave: (data: any) => void, onCancel: () => void }) {
    const [formData, setFormData] = React.useState({
        title: activity?.title || '',
        category: activity?.category || '',
        school: activity?.school || '',
        date: activity?.date || new Date().toISOString().split('T')[0],
        description: activity?.description || '',
        facilitator: activity?.facilitator || '',
        children: {
            boys: activity?.children?.boys || 0,
            girls: activity?.children?.girls || 0,
        },
        teachers: {
            male: activity?.teachers?.male || 0,
            female: activity?.teachers?.female || 0,
        },
        adults: {
            male: activity?.adults?.male || 0,
            female: activity?.adults?.female || 0,
        },
        grades: activity?.grades || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
            <div className="grid gap-2">
                <Label htmlFor="title">Activity Title</Label>
                <Input id="title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="category">Category</Label>
                     <Select value={formData.category} onValueChange={value => setFormData({...formData, category: value})}>
                        <SelectTrigger id="category">
                            <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Club">Club</SelectItem>
                            <SelectItem value="Workshop">Workshop</SelectItem>
                            <SelectItem value="Library">Library</SelectItem>
                            <SelectItem value="Sports">Sports</SelectItem>
                            <SelectItem value="Education">Education</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="school">School / Location</Label>
                    <Input id="school" value={formData.school} onChange={e => setFormData({...formData, school: e.target.value})} required />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="facilitator">Facilitator</Label>
                    <Input id="facilitator" value={formData.facilitator} onChange={e => setFormData({...formData, facilitator: e.target.value})} required />
                </div>
            </div>
            <fieldset className="grid gap-4 rounded-lg border p-4">
              <legend className="-ml-1 px-1 text-sm font-medium">
                Participants
              </legend>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="children-boys">Boys</Label>
                    <Input id="children-boys" type="number" value={formData.children.boys} onChange={e => setFormData({...formData, children: {...formData.children, boys: Number(e.target.value)}})} />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="children-girls">Girls</Label>
                    <Input id="children-girls" type="number" value={formData.children.girls} onChange={e => setFormData({...formData, children: {...formData.children, girls: Number(e.target.value)}})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="grid gap-2">
                    <Label htmlFor="teachers-male">Male Teachers</Label>
                    <Input id="teachers-male" type="number" value={formData.teachers.male} onChange={e => setFormData({...formData, teachers: {...formData.teachers, male: Number(e.target.value)}})} />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="teachers-female">Female Teachers</Label>
                    <Input id="teachers-female" type="number" value={formData.teachers.female} onChange={e => setFormData({...formData, teachers: {...formData.teachers, female: Number(e.target.value)}})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="grid gap-2">
                    <Label htmlFor="adults-male">Male Adults</Label>
                    <Input id="adults-male" type="number" value={formData.adults.male} onChange={e => setFormData({...formData, adults: {...formData.adults, male: Number(e.target.value)}})} />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="adults-female">Female Adults</Label>
                    <Input id="adults-female" type="number" value={formData.adults.female} onChange={e => setFormData({...formData, adults: {...formData.adults, female: Number(e.target.value)}})} />
                </div>
              </div>
            </fieldset>

            <div className="grid gap-2">
                <Label htmlFor="grades">Grades / Groups Involved</Label>
                <Input id="grades" value={formData.grades} onChange={e => setFormData({...formData, grades: e.target.value})} placeholder="e.g. 5-7 or U-17 Girls" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Briefly describe the activity." />
            </div>
             <DialogFooter className="pt-4">
                <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                <Button type="submit">Save Activity</Button>
            </DialogFooter>
        </form>
    );
}

export default function ActivitiesPage() {
  const { toast } = useToast();
  const [activities, setActivities] = React.useState(initialActivities);
  const [selectedActivity, setSelectedActivity] = React.useState<Activity | null>(null);
  const [isAddEditDialogOpen, setIsAddEditDialogOpen] = React.useState(false);

  const totalParticipants = (activity: Activity) => {
    return activity.children.boys + activity.children.girls + activity.teachers.male + activity.teachers.female + activity.adults.male + activity.adults.female;
  }

  const handleSaveActivity = (formData: Omit<Activity, 'id' | 'icon' | 'categoryColor'>) => {
    const categoryColors: { [key: string]: string } = {
        Club: 'bg-green-100 text-green-800',
        Workshop: 'bg-purple-100 text-purple-800',
        Library: 'bg-blue-100 text-blue-800',
        Sports: 'bg-orange-100 text-orange-800',
        Education: 'bg-red-100 text-red-800',
        Other: 'bg-gray-100 text-gray-800',
    };
     const icons: { [key: string]: React.ElementType } = {
        Club: Users,
        Workshop: TrendingUp,
        Library: BookOpen,
        Sports: Users,
        Education: BookOpen,
        Other: BookOpen,
    };

    if (selectedActivity) {
      // Edit mode
      setActivities(activities.map(act => 
        act.id === selectedActivity.id 
          ? { 
              ...selectedActivity, 
              ...formData, 
              categoryColor: categoryColors[formData.category] || categoryColors['Other'],
              icon: icons[formData.category] || icons['Other'],
            } 
          : act
      ));
      toast({ title: 'Activity Updated', description: `"${formData.title}" has been updated.` });
    } else {
      // Add new mode
      const newActivity: Activity = {
        ...formData,
        id: Date.now(),
        categoryColor: categoryColors[formData.category] || categoryColors['Other'],
        icon: icons[formData.category] || icons['Other'],
      };
      setActivities([newActivity, ...activities]);
      toast({ title: 'Activity Added', description: `"${formData.title}" has been created.` });
    }
    setIsAddEditDialogOpen(false);
    setSelectedActivity(null);
  };
  
  const handleExport = (type: 'PDF' | 'CSV') => {
    toast({
        title: `Exporting to ${type}`,
        description: `Your activities are being exported.`,
    });
    
    if (type === 'CSV') {
        const csvHeader = "ID,Title,School,Category,Date,Description,Facilitator,Children (Boys),Children (Girls),Teachers (Male),Teachers (Female),Adults (Male),Adults (Female),Grades,Total Participants\n";
        const csvRows = activities.map(a => 
            [a.id, `"${a.title}"`, `"${a.school}"`, a.category, a.date, `"${a.description}"`, `"${a.facilitator}"`, a.children.boys, a.children.girls, a.teachers.male, a.teachers.female, a.adults.male, a.adults.female, `"${a.grades}"`, totalParticipants(a)].join(',')
        ).join('\n');
        const csvContent = csvHeader + csvRows;
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', 'activities.csv');
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    } else if (type === 'PDF') {
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text('Activities Report', 14, 22);
        doc.setFontSize(11);
        doc.setTextColor(100);
        const dateStr = `Report generated on: ${new Date().toLocaleDateString()}`;
        doc.text(dateStr, 14, 30);

        const columns = ["Date", "Title", "Category", "School", "Facilitator", "Participants"];
        const rows = activities.map(a => [
            new Date(a.date).toLocaleDateString(),
            a.title,
            a.category,
            a.school,
            a.facilitator,
            totalParticipants(a)
        ]);

        autoTable(doc, {
            startY: 40,
            head: [columns],
            body: rows,
            theme: 'striped',
            headStyles: { fillColor: [37, 99, 235] },
        });
        doc.save('activities.pdf');
    }
  };
  
  const handleDelete = (activity: Activity) => {
    if(confirm(`Are you sure you want to delete "${activity.title}"?`)) {
      setActivities(activities.filter(a => a.id !== activity.id));
      toast({ variant: 'destructive', title: 'Activity Deleted', description: `"${activity.title}" has been removed.`});
    }
  }

  const openEditDialog = (activity: Activity) => {
    setSelectedActivity(activity);
    setIsAddEditDialogOpen(true);
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold md:text-3xl">Learning Activities</h1>
          <p className="text-muted-foreground">Track and manage learning centre activities and participation</p>
        </div>
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    <Upload className="h-4 w-4" />
                    Export
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => handleExport('PDF')}>
                    <FileText className="mr-2 h-4 w-4" />
                    Export to PDF
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => handleExport('CSV')}>
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    Export to CSV
                </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button onClick={() => { setSelectedActivity(null); setIsAddEditDialogOpen(true); }}>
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
                        <DropdownMenuItem onSelect={() => openEditDialog(item)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem>View Participants</DropdownMenuItem>
                         <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600" onSelect={() => handleDelete(item)}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-1 gap-4">
              <div className="flex items-center justify-between text-sm">
                <Badge variant="secondary" className={item.categoryColor}>{item.category}</Badge>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground flex-1">{item.description}</p>
              {totalParticipants(item) > 0 && (
                 <div className="flex items-center gap-2 text-sm font-medium">
                  <Users className="h-4 w-4" />
                  <span>{totalParticipants(item)} participants</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      <Dialog open={isAddEditDialogOpen} onOpenChange={(open) => { setIsAddEditDialogOpen(open); if (!open) setSelectedActivity(null); }}>
          <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                  <DialogTitle>{selectedActivity ? 'Edit Activity' : 'Add New Activity'}</DialogTitle>
                  <DialogDescription>
                      {selectedActivity ? `Update the details for ${selectedActivity.title}.` : 'Enter the details for the new activity.'}
                  </DialogDescription>
              </DialogHeader>
              <ActivityForm activity={selectedActivity} onSave={handleSaveActivity} onCancel={() => { setIsAddEditDialogOpen(false); setSelectedActivity(null); }} />
          </DialogContent>
      </Dialog>
    </div>
  );
}

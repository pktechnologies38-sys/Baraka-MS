
'use client';

import * as React from 'react';
import {
  MoreHorizontal,
  PlusCircle,
  Search,
  Users,
  Heart,
  School,
  FileUp,
  ListFilter,
  UserPlus,
  Eye,
  Edit,
  DollarSign,
  UserX,
  FileText,
  FileSpreadsheet,
} from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const initialStudents = [
  {
    id: 1,
    name: 'Amina Zulu',
    level: 'Primary/Secondary',
    school: 'Kabwe Primary',
    grade: 5,
    status: 'Sponsored',
    sponsor: 'John Doe',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'AZ',
  },
  {
    id: 2,
    name: 'Bwalya Chanda',
    level: 'Primary/Secondary',
    school: 'Lusaka Secondary',
    grade: 9,
    status: 'Unsponsored',
    sponsor: null,
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'BC',
  },
  {
    id: 3,
    name: 'Chisomo Phiri',
    level: 'Primary/Secondary',
    school: 'Ndola Primary',
    grade: 3,
    status: 'Sponsored',
    sponsor: 'Jane Smith',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'CP',
  },
  {
    id: 4,
    name: 'Dalitso Banda',
    level: 'Tertiary',
    school: 'University of Zambia',
    grade: 2,
    status: 'Unsponsored',
    sponsor: null,
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'DB',
  },
  {
    id: 5,
    name: 'Eshe Mwansa',
    level: 'Tertiary',
    school: 'Copperbelt University',
    grade: 4,
    status: 'Sponsored',
    sponsor: 'William Kim',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'EM',
  },
];

const initialSponsors = [
  {
    id: 1,
    name: 'John Doe',
  },
  {
    id: 2,
    name: 'Jane Smith',
  },
  {
    id: 3,
    name: 'William Kim',
  },
  {
    id: 4,
    name: 'The Gates Foundation',
  },
];

type Student = (typeof initialStudents)[0];

const zambianUniversities = [
    "University of Zambia",
    "Copperbelt University",
    "Mulungushi University",
    "Kwame Nkrumah University",
    "Levy Mwanawasa Medical University",
    "Chalimbana University",
    "Mukuba University",
    "Palabana University",
    "Zambia Catholic University",
    "Cavendish University",
    "DMI-St. Eugene University",
    "Gideon Robert University",
    "Greenwood University",
    "Information and Communication University",
    "Lusaka Apex Medical University",
    "Management College of Southern Africa",
    "Northrise University",
    "Paglory University",
    "Rockview University",
    "Rusangu University",
    "South Valley University",
    "St. Bonaventure University",
    "Sunlands University",
    "Texila American University",
    "Trinity University",
    "Twin-Palm Leadership University",
    "Unicaf University",
    "University of Africa",
    "University of Lusaka",
    "Victoria Falls University of Technology",
    "Zambian Christian University",
    "Zambian Open University",
];


export default function StudentsPage() {
    const { toast } = useToast();
    const [students, setStudents] = React.useState(initialStudents);
    const [selectedStudent, setSelectedStudent] = React.useState<Student | null>(null);
    const [isViewDialogOpen, setIsViewDialogOpen] = React.useState(false);
    const [isAddEditDialogOpen, setIsAddEditDialogOpen] = React.useState(false);
    const [isSponsorDialogOpen, setIsSponsorDialogOpen] = React.useState(false);
    
    const [searchTerm, setSearchTerm] = React.useState('');
    const [statusFilters, setStatusFilters] = React.useState<string[]>([]);
    const [schoolFilters, setSchoolFilters] = React.useState<string[]>([]);
    const [selectedSponsor, setSelectedSponsorInDialog] = React.useState<string>('');

    const uniqueSchools = [...new Set(initialStudents.map(s => s.school))];

    const filteredStudents = React.useMemo(() => {
        return students.filter(student => {
            const searchLower = searchTerm.toLowerCase();
            const matchesSearch = 
                student.name.toLowerCase().includes(searchLower) ||
                student.school.toLowerCase().includes(searchLower) ||
                (student.sponsor && student.sponsor.toLowerCase().includes(searchLower));

            const matchesStatus = statusFilters.length === 0 || statusFilters.includes(student.status);
            const matchesSchool = schoolFilters.length === 0 || schoolFilters.includes(student.school);

            return matchesSearch && matchesStatus && matchesSchool;
        });
    }, [students, searchTerm, statusFilters, schoolFilters]);
    
    const toggleFilter = (filterList: string[], setFilterList: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
        const newFilterList = filterList.includes(value)
            ? filterList.filter(item => item !== value)
            : [...filterList, value];
        setFilterList(newFilterList);
    };


    const kpiData = [
        { title: 'Total Students', value: students.length, icon: Users },
        { title: 'Sponsored', value: students.filter(s => s.status === 'Sponsored').length, icon: Heart },
        { title: 'Unsponsored', value: students.filter(s => s.status !== 'Sponsored').length, icon: UserX },
        { title: 'Schools & Universities', value: new Set(students.map(s => s.school)).size, icon: School },
    ];

    const openDialog = (dialog: 'view' | 'edit' | 'sponsor', student: Student) => {
        setSelectedStudent(student);
        if (dialog === 'view') setIsViewDialogOpen(true);
        if (dialog === 'edit') setIsAddEditDialogOpen(true);
        if (dialog === 'sponsor') {
            setSelectedSponsorInDialog('');
            setIsSponsorDialogOpen(true);
        }
    };
    
    const handleSaveStudent = (formData: Omit<Student, 'id' | 'avatarUrl' | 'fallback' | 'sponsor'>) => {
        if(selectedStudent) {
            // Edit
            setStudents(students.map(s => s.id === selectedStudent.id ? {...selectedStudent, ...formData} : s));
            toast({ title: 'Student Updated', description: `${formData.name}'s profile has been updated.` });
        } else {
            // Add
            const newStudent = { ...formData, id: Date.now(), avatarUrl: 'https://placehold.co/40x40.png', fallback: formData.name.split(' ').map(n => n[0]).join('').toUpperCase(), sponsor: null };
            setStudents([newStudent, ...students]);
            toast({ title: 'Student Added', description: `${formData.name} has been added to the system.` });
        }
        setIsAddEditDialogOpen(false);
        setSelectedStudent(null);
    };

    const handleSponsor = () => {
        if(!selectedStudent || !selectedSponsor) {
            toast({ variant: 'destructive', title: 'Sponsorship Failed', description: 'Please select a sponsor.' });
            return;
        }
        setStudents(students.map(s => s.id === selectedStudent.id ? {...s, status: 'Sponsored', sponsor: selectedSponsor } : s));
        toast({ title: 'Student Sponsored!', description: `${selectedStudent.name} is now sponsored by ${selectedSponsor}.` });
        setIsSponsorDialogOpen(false);
        setSelectedStudent(null);
        setSelectedSponsorInDialog('');
    }

    const handleRemoveSponsorship = (student: Student) => {
        setStudents(students.map(s => s.id === student.id ? {...s, status: 'Unsponsored', sponsor: null } : s));
        toast({ title: 'Sponsorship Removed', description: `${student.name} is no longer sponsored.` });
    };

    const handleExport = (type: 'PDF' | 'CSV') => {
        toast({
            title: `Exporting to ${type}`,
            description: `Your student data is being exported.`,
        });

        if (type === 'CSV') {
            const csvHeader = "ID,Name,Level,School,Grade,Status,Sponsor\n";
            const csvRows = filteredStudents.map(s => 
                [s.id, `"${s.name}"`, s.level, `"${s.school}"`, s.grade, s.status, `"${s.sponsor || ''}"`].join(',')
            ).join('\n');
            const csvContent = csvHeader + csvRows;
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            if (link.download !== undefined) {
                const url = URL.createObjectURL(blob);
                link.setAttribute('href', url);
                link.setAttribute('download', 'students.csv');
                link.style.visibility = 'hidden';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        } else if (type === 'PDF') {
            const doc = new jsPDF();
            doc.setFontSize(18);
            doc.text('Students List', 14, 22);
            doc.setFontSize(11);
            doc.setTextColor(100);
            const dateStr = `Report generated on: ${new Date().toLocaleDateString()}`;
            doc.text(dateStr, 14, 30);

            const columns = ["Name", "Institution", "Grade/Year", "Sponsorship", "Sponsor"];
            const rows = filteredStudents.map(s => [
                s.name,
                s.school,
                s.grade,
                s.status,
                s.sponsor || 'N/A'
            ]);

            autoTable(doc, {
                startY: 40,
                head: [columns],
                body: rows,
                theme: 'striped',
                headStyles: { fillColor: [37, 99, 235] },
            });
            doc.save('students.pdf');
        }
    };
  
  return (
    <div className="flex flex-1 flex-col gap-6">
       <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold md:text-3xl">Student Management</h1>
          <p className="text-muted-foreground">Track, manage, and sponsor students.</p>
        </div>
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    <FileUp className="h-4 w-4" />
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
          <Button onClick={() => { setSelectedStudent(null); setIsAddEditDialogOpen(true); }}>
            <UserPlus className="h-4 w-4" />
            New Student
          </Button>
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{kpi.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

       <Card>
        <CardHeader className="flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="grid gap-1">
            <CardTitle>Students</CardTitle>
            <CardDescription>
              Browse and manage student profiles and sponsorship status.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
             <div className="relative flex-1 md:grow-0">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search students..."
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <ListFilter className="h-4 w-4" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                <DropdownMenuSeparator/>
                <DropdownMenuCheckboxItem checked={statusFilters.includes('Sponsored')} onCheckedChange={() => toggleFilter(statusFilters, setStatusFilters, 'Sponsored')}>Sponsored</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked={statusFilters.includes('Unsponsored')} onCheckedChange={() => toggleFilter(statusFilters, setStatusFilters, 'Unsponsored')}>Unsponsored</DropdownMenuCheckboxItem>
                 <DropdownMenuSeparator/>
                 <DropdownMenuLabel>Filter by School</DropdownMenuLabel>
                 <DropdownMenuSeparator/>
                 {uniqueSchools.map(school => (
                    <DropdownMenuCheckboxItem key={school} checked={schoolFilters.includes(school)} onCheckedChange={() => toggleFilter(schoolFilters, setSchoolFilters, school)}>
                        {school}
                    </DropdownMenuCheckboxItem>
                 ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead className="hidden md:table-cell">Institution</TableHead>
                <TableHead className="hidden md:table-cell">Grade/Year</TableHead>
                <TableHead>Sponsorship</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border">
                        <AvatarImage src={student.avatarUrl} alt={student.name} data-ai-hint="student portrait" />
                        <AvatarFallback>{student.fallback}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{student.name}</div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{student.school}</TableCell>
                   <TableCell className="hidden md:table-cell">{student.grade}</TableCell>
                  <TableCell>
                    <Badge variant={student.status === 'Sponsored' ? 'default' : 'secondary'} className={student.status === 'Sponsored' ? 'bg-green-100 text-green-800' : ''}>
                      {student.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onSelect={() => openDialog('view', student)}>
                            <Eye className="mr-2 h-4 w-4" /> View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => openDialog('edit', student)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit Student
                        </DropdownMenuItem>
                         <DropdownMenuSeparator />
                         {student.status === 'Sponsored' ? (
                            <DropdownMenuItem onSelect={() => handleRemoveSponsorship(student)}>
                                <UserX className="mr-2 h-4 w-4" /> Remove Sponsorship
                            </DropdownMenuItem>
                         ) : (
                            <DropdownMenuItem onSelect={() => openDialog('sponsor', student)}>
                                <DollarSign className="mr-2 h-4 w-4" /> Sponsor Student
                            </DropdownMenuItem>
                         )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* View Student Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Student Profile</DialogTitle>
          </DialogHeader>
          {selectedStudent && (
             <div className="space-y-4 py-4">
                <div className="flex items-center gap-4">
                    <Avatar className="h-24 w-24 border">
                        <AvatarImage src={selectedStudent.avatarUrl} alt={selectedStudent.name} data-ai-hint="student portrait" />
                        <AvatarFallback>{selectedStudent.fallback}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1">
                        <h2 className="text-2xl font-bold">{selectedStudent.name}</h2>
                        <p className="text-muted-foreground">{selectedStudent.school} - {selectedStudent.level === 'Tertiary' ? `Year ${selectedStudent.grade}` : `Grade ${selectedStudent.grade}`}</p>
                        <Badge variant={selectedStudent.status === 'Sponsored' ? 'default' : 'secondary'} className="w-fit">{selectedStudent.status}</Badge>
                    </div>
                </div>
                <Card>
                    <CardContent className="pt-6 space-y-2">
                        <h3 className="font-semibold">Sponsorship Details</h3>
                        {selectedStudent.sponsor ? (
                            <p className="text-sm text-muted-foreground">Sponsored by: <span className="font-medium text-foreground">{selectedStudent.sponsor}</span></p>
                        ) : (
                            <p className="text-sm text-muted-foreground">This student is awaiting sponsorship.</p>
                        )}
                        <h3 className="font-semibold pt-4">Background</h3>
                        <p className="text-sm text-muted-foreground">
                            A brief bio about the student will appear here, covering their family, interests, and academic progress.
                        </p>
                    </CardContent>
                </Card>
            </div>
          )}
           <DialogFooter>
                <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>Close</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Add/Edit Student Dialog */}
      <Dialog open={isAddEditDialogOpen} onOpenChange={(open) => { setIsAddEditDialogOpen(open); if(!open) setSelectedStudent(null); }}>
          <DialogContent>
              <DialogHeader>
                  <DialogTitle>{selectedStudent ? 'Edit Student' : 'Add New Student'}</DialogTitle>
                  <DialogDescription>
                      {selectedStudent ? `Update the profile for ${selectedStudent.name}.` : 'Enter the details for the new student.'}
                  </DialogDescription>
              </DialogHeader>
              <StudentForm student={selectedStudent} onSave={handleSaveStudent} onCancel={() => { setIsAddEditDialogOpen(false); setSelectedStudent(null); }} />
          </DialogContent>
      </Dialog>
      
      {/* Sponsor Student Dialog */}
        <Dialog open={isSponsorDialogOpen} onOpenChange={(open) => { if (!open) setSelectedStudent(null); setIsSponsorDialogOpen(open); }}>
          <DialogContent className="sm:max-w-md">
              <DialogHeader>
                  <DialogTitle>Sponsor {selectedStudent?.name}</DialogTitle>
                  <DialogDescription>
                      Assign a sponsor to this student.
                  </DialogDescription>
              </DialogHeader>
              <div className="py-4 space-y-2">
                  <Label htmlFor="sponsor-name">Sponsor</Label>
                  <Select value={selectedSponsor} onValueChange={setSelectedSponsorInDialog}>
                      <SelectTrigger id="sponsor-name">
                          <SelectValue placeholder="Select a sponsor" />
                      </SelectTrigger>
                      <SelectContent>
                          {initialSponsors.map(sponsor => (
                              <SelectItem key={sponsor.id} value={sponsor.name}>{sponsor.name}</SelectItem>
                          ))}
                      </SelectContent>
                  </Select>
              </div>
              <DialogFooter>
                  <Button variant="outline" onClick={() => setIsSponsorDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleSponsor}>Confirm Sponsorship</Button>
              </DialogFooter>
          </DialogContent>
      </Dialog>
      
    </div>
  );
}

function StudentForm({ student, onSave, onCancel }: { student?: Student | null, onSave: (data: any) => void, onCancel: () => void }) {
    const [formData, setFormData] = React.useState({
        name: student?.name || '',
        level: student?.level || 'Primary/Secondary',
        school: student?.school || '',
        grade: student?.grade || '',
        status: student?.status || 'Unsponsored'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };
    
    const handleLevelChange = (value: string) => {
        setFormData({...formData, level: value, school: '' });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
            <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div className="grid gap-2">
                    <Label htmlFor="level">Education Level</Label>
                    <Select value={formData.level} onValueChange={handleLevelChange}>
                        <SelectTrigger id="level">
                            <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Primary/Secondary">Primary/Secondary</SelectItem>
                            <SelectItem value="Tertiary">Tertiary</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="grade">{formData.level === 'Tertiary' ? 'Year of Study' : 'Grade'}</Label>
                    <Input id="grade" type="number" value={formData.grade} onChange={e => setFormData({...formData, grade: Number(e.target.value)})} required />
                </div>
            </div>
             <div className="grid gap-2">
                <Label htmlFor="school">{formData.level === 'Tertiary' ? 'University' : 'School'}</Label>
                <Select value={formData.school} onValueChange={value => setFormData({...formData, school: value})}>
                    <SelectTrigger id="school">
                        <SelectValue placeholder="Select institution" />
                    </SelectTrigger>
                    <SelectContent>
                        {formData.level === 'Tertiary' ? (
                            zambianUniversities.map(uni => <SelectItem key={uni} value={uni}>{uni}</SelectItem>)
                        ) : (
                            <>
                                <SelectItem value="Kabwe Primary">Kabwe Primary</SelectItem>
                                <SelectItem value="Lusaka Secondary">Lusaka Secondary</SelectItem>
                                <SelectItem value="Ndola Primary">Ndola Primary</SelectItem>
                            </>
                        )}
                    </SelectContent>
                </Select>
            </div>
            <div className="grid gap-2">
                <Label>Bio</Label>
                <Textarea placeholder="Brief background information about the student..." />
            </div>
             <DialogFooter>
                <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                <Button type="submit">Save Changes</Button>
            </DialogFooter>
        </form>
    );
}

    

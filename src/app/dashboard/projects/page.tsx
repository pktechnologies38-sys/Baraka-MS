
'use client';

import * as React from 'react';
import {
  Briefcase,
  CheckCircle,
  Clock,
  DollarSign,
  Filter,
  List,
  MoreHorizontal,
  PlusCircle,
  Search,
  Users,
  LayoutGrid,
  MapPin,
  Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const kpiData = [
  { title: 'Active Projects', value: '4', icon: Briefcase, color: 'text-blue-500' },
  { title: 'Total Budget', value: 'K3,137,500', icon: DollarSign, color: 'text-green-500' },
  { title: 'Projects Completed', value: '12', icon: CheckCircle, color: 'text-purple-500' },
  { title: 'Community Impact', value: '5,000+ People', icon: Users, color: 'text-yellow-500' },
];

const initialProjects = [
  {
    id: 1,
    title: 'Kabwe School Block Construction',
    category: 'Infrastructure',
    location: 'Kabwe, Central Province',
    status: 'In Progress',
    statusColor: 'bg-blue-100 text-blue-800',
    progress: 65,
    budget: 1250000,
    spent: 812500,
    teamSize: 12,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'construction school',
    description: 'Construction of a new 3-classroom block to increase student capacity and provide a better learning environment.',
    team: [
        { name: 'John Phiri', role: 'Project Manager', avatarUrl: 'https://placehold.co/40x40.png' },
        { name: 'Alice Banda', role: 'Lead Engineer', avatarUrl: 'https://placehold.co/40x40.png' },
    ]
  },
  {
    id: 2,
    title: 'Lusaka Community Borehole',
    category: 'Water & Sanitation',
    location: 'Lusaka, Lusaka Province',
    status: 'Completed',
    statusColor: 'bg-green-100 text-green-800',
    progress: 100,
    budget: 375000,
    spent: 370000,
    teamSize: 5,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'water well',
    description: 'Installation of a new borehole to provide clean and safe drinking water to over 500 community members.',
    team: [
        { name: 'Mary Tembo', role: 'Coordinator', avatarUrl: 'https://placehold.co/40x40.png' },
    ]
  },
  {
    id: 3,
    title: 'Ndola Learning Center Furnishing',
    category: 'Education',
    location: 'Ndola, Copperbelt Province',
    status: 'In Progress',
    statusColor: 'bg-blue-100 text-blue-800',
    progress: 30,
    budget: 212500,
    spent: 62500,
    teamSize: 4,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'classroom furniture',
    description: 'Procurement and setup of desks, chairs, and learning materials for the newly established learning center.',
    team: [
        { name: 'David Kaunda', role: 'Logistics Officer', avatarUrl: 'https://placehold.co/40x40.png' },
        { name: 'Grace Moyo', role: 'Volunteer Lead', avatarUrl: 'https://placehold.co/40x40.png' },
    ]
  },
  {
    id: 4,
    title: 'Solar Power for Chingola Clinic',
    category: 'Energy',
    location: 'Chingola, Copperbelt Province',
    status: 'Planning',
    statusColor: 'bg-yellow-100 text-yellow-800',
    progress: 10,
    budget: 875000,
    spent: 25000,
    teamSize: 3,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'solar panels',
    description: 'Installation of a solar power system to provide reliable electricity to the local health clinic, improving healthcare services.',
    team: [
        { name: 'Peter Bwalya', role: 'Lead Technician', avatarUrl: 'https://placehold.co/40x40.png' },
    ]
  },
];

type Project = (typeof initialProjects)[0];

function ProjectForm({ project, onSave, onCancel }: { project?: Project | null, onSave: (data: any) => void, onCancel: () => void }) {
    const [formData, setFormData] = React.useState({
        title: project?.title || '',
        category: project?.category || '',
        location: project?.location || '',
        budget: project?.budget || 0,
        description: project?.description || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
            <div className="grid gap-2">
                <Label htmlFor="title">Project Title</Label>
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
                            <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                            <SelectItem value="Water & Sanitation">Water & Sanitation</SelectItem>
                            <SelectItem value="Education">Education</SelectItem>
                            <SelectItem value="Energy">Energy</SelectItem>
                            <SelectItem value="Health">Health</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="budget">Budget (ZMW)</Label>
                    <Input id="budget" type="number" value={formData.budget} onChange={e => setFormData({...formData, budget: Number(e.target.value)})} required />
                </div>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} required />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Briefly describe the project objectives and scope." />
            </div>
             <DialogFooter>
                <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                <Button type="submit">Save Project</Button>
            </DialogFooter>
        </form>
    );
}

export default function ProjectsPage() {
    const { toast } = useToast();
    const [projects, setProjects] = React.useState(initialProjects);
    const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);
    const [isAddEditDialogOpen, setIsAddEditDialogOpen] = React.useState(false);
    const [isViewDialogOpen, setIsViewDialogOpen] = React.useState(false);
    const [isTeamDialogOpen, setIsTeamDialogOpen] = React.useState(false);

    const [searchTerm, setSearchTerm] = React.useState('');
    const [statusFilters, setStatusFilters] = React.useState<string[]>([]);
    const [categoryFilters, setCategoryFilters] = React.useState<string[]>([]);
    
    const uniqueStatuses = [...new Set(initialProjects.map(p => p.status))];
    const uniqueCategories = [...new Set(initialProjects.map(p => p.category))];
    
    const toggleFilter = (filterList: string[], setFilterList: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
        const newFilterList = filterList.includes(value)
            ? filterList.filter(item => item !== value)
            : [...filterList, value];
        setFilterList(newFilterList);
    };
    
    const filteredProjects = React.useMemo(() => {
        return projects.filter(project => {
            const searchLower = searchTerm.toLowerCase();
            const matchesSearch = 
                project.title.toLowerCase().includes(searchLower) ||
                project.location.toLowerCase().includes(searchLower) ||
                project.category.toLowerCase().includes(searchLower);

            const matchesStatus = statusFilters.length === 0 || statusFilters.includes(project.status);
            const matchesCategory = categoryFilters.length === 0 || categoryFilters.includes(project.category);

            return matchesSearch && matchesStatus && matchesCategory;
        });
    }, [projects, searchTerm, statusFilters, categoryFilters]);

    const openDialog = (dialog: 'view' | 'edit' | 'team' | 'delete', project: Project) => {
        setSelectedProject(project);
        if (dialog === 'view') setIsViewDialogOpen(true);
        if (dialog === 'edit') setIsAddEditDialogOpen(true);
        if (dialog === 'team') setIsTeamDialogOpen(true);
        if (dialog === 'delete') {
            // Placeholder for delete confirmation
            if(confirm(`Are you sure you want to delete "${project.title}"?`)) {
                setProjects(projects.filter(p => p.id !== project.id));
                toast({ variant: 'destructive', title: 'Project Deleted', description: `"${project.title}" has been removed.`});
            }
        }
    };
    
    const handleSaveProject = (formData: Omit<Project, 'id' | 'status' | 'statusColor' | 'progress' | 'spent' | 'teamSize' | 'imageUrl' | 'aiHint' | 'team'>) => {
        if(selectedProject) {
            // Edit
            setProjects(projects.map(p => p.id === selectedProject.id ? {...selectedProject, ...formData} : p));
            toast({ title: 'Project Updated', description: `"${formData.title}" has been updated.` });
        } else {
            // Add new
            const newProject: Project = {
                ...formData,
                id: Date.now(),
                status: 'Planning',
                statusColor: 'bg-yellow-100 text-yellow-800',
                progress: 0,
                spent: 0,
                teamSize: 1,
                imageUrl: 'https://placehold.co/600x400.png',
                aiHint: 'new project',
                team: [],
            };
            setProjects([newProject, ...projects]);
            toast({ title: 'Project Added', description: `"${formData.title}" has been created.` });
        }
        setIsAddEditDialogOpen(false);
        setSelectedProject(null);
    };

  return (
    <TooltipProvider>
      <div className="flex flex-1 flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold md:text-3xl">Operations Projects</h1>
            <p className="text-muted-foreground">Track and manage infrastructure and community projects</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => { setSelectedProject(null); setIsAddEditDialogOpen(true); }}>
              <PlusCircle className="h-4 w-4" />
              New Project
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {kpiData.map((kpi) => (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                <kpi.icon className={`h-5 w-5 ${kpi.color}`} />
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
                    <CardTitle>Project Portfolio</CardTitle>
                    <CardDescription>
                        An overview of all ongoing and completed projects.
                    </CardDescription>
                </div>
                 <div className="flex items-center gap-2">
                    <div className="relative flex-1 md:grow-0">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search projects..."
                            className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="gap-2">
                            <Filter className="h-4 w-4" />
                            Filter
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                        <DropdownMenuSeparator/>
                        {uniqueStatuses.map(status => (
                            <DropdownMenuCheckboxItem key={status} checked={statusFilters.includes(status)} onCheckedChange={() => toggleFilter(statusFilters, setStatusFilters, status)}>
                                {status}
                            </DropdownMenuCheckboxItem>
                        ))}
                         <DropdownMenuSeparator/>
                         <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                         <DropdownMenuSeparator/>
                         {uniqueCategories.map(cat => (
                            <DropdownMenuCheckboxItem key={cat} checked={categoryFilters.includes(cat)} onCheckedChange={() => toggleFilter(categoryFilters, setCategoryFilters, cat)}>
                                {cat}
                            </DropdownMenuCheckboxItem>
                         ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                     <div className="flex items-center rounded-md bg-secondary p-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 bg-background shadow"><LayoutGrid className="h-4 w-4"/></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><List className="h-4 w-4"/></Button>
                    </div>
                 </div>
            </CardHeader>
            <CardContent>
                 <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                    {filteredProjects.map((project, index) => (
                      <Card key={index} className="flex flex-col overflow-hidden">
                        <CardHeader className="p-0">
                           <div className="relative">
                               <Image
                                    src={project.imageUrl}
                                    alt={project.title}
                                    width={600}
                                    height={400}
                                    className="aspect-[16/9] w-full object-cover"
                                    data-ai-hint={project.aiHint}
                                />
                               <div className="absolute right-4 top-4">
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="secondary" size="icon" className="h-8 w-8 bg-background/80 hover:bg-background">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem onSelect={() => openDialog('view', project)}>View Details</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => openDialog('edit', project)}>Edit Project</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => openDialog('team', project)}>Manage Team</DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem className="text-red-600" onSelect={() => openDialog('delete', project)}>
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Delete Project
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                               </div>
                           </div>
                        </CardHeader>
                        <CardContent className="flex flex-1 flex-col gap-4 p-4">
                            <div className="flex items-start justify-between gap-2">
                                <div className="grid gap-1">
                                    <CardTitle className="text-lg">{project.title}</CardTitle>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Briefcase className="h-4 w-4" />
                                        <span>{project.category}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <MapPin className="h-4 w-4" />
                                        <span>{project.location}</span>
                                    </div>
                                </div>
                                <Badge variant="secondary" className={`whitespace-nowrap ${project.statusColor}`}>{project.status}</Badge>
                            </div>
                           
                            <div className="flex flex-1 flex-col justify-end gap-4">
                                <div>
                                    <div className="mb-1 flex justify-between text-sm">
                                        <span className="font-medium text-muted-foreground">Progress</span>
                                        <span className="font-semibold">{project.progress}%</span>
                                    </div>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Progress value={project.progress} aria-label={`${project.progress}% complete`} />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>{project.progress}% complete</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>
                                <div className="flex items-center justify-between text-sm text-muted-foreground">
                                    <div className="flex items-center gap-2">
                                        <DollarSign className="h-4 w-4" />
                                        <span>{`K${project.spent.toLocaleString()} / K${project.budget.toLocaleString()}`}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Users className="h-4 w-4" />
                                        <span>{project.teamSize} members</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                      </Card>
                    ))}
                 </div>
            </CardContent>
        </Card>
      </div>

      {/* Add/Edit Project Dialog */}
      <Dialog open={isAddEditDialogOpen} onOpenChange={(open) => { setIsAddEditDialogOpen(open); if(!open) setSelectedProject(null); }}>
          <DialogContent>
              <DialogHeader>
                  <DialogTitle>{selectedProject ? 'Edit Project' : 'Add New Project'}</DialogTitle>
                  <DialogDescription>
                      {selectedProject ? `Update the details for ${selectedProject.title}.` : 'Enter the details for the new project.'}
                  </DialogDescription>
              </DialogHeader>
              <ProjectForm project={selectedProject} onSave={handleSaveProject} onCancel={() => { setIsAddEditDialogOpen(false); setSelectedProject(null); }} />
          </DialogContent>
      </Dialog>
      
      {/* View Project Dialog */}
       <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedProject?.title}</DialogTitle>
            <DialogDescription>{selectedProject?.category} | {selectedProject?.location}</DialogDescription>
          </DialogHeader>
          {selectedProject && (
             <div className="grid gap-6 py-4">
                <div className="grid gap-2">
                    <p className="text-sm text-muted-foreground">{selectedProject.description}</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Card>
                        <CardHeader className="pb-2">
                           <CardDescription>BUDGET</CardDescription>
                           <CardTitle className="text-2xl">K{selectedProject.spent.toLocaleString()} / K{selectedProject.budget.toLocaleString()}</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <Progress value={(selectedProject.spent / selectedProject.budget) * 100} />
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="pb-2">
                           <CardDescription>PROGRESS</CardDescription>
                           <CardTitle className="text-2xl">{selectedProject.progress}%</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Progress value={selectedProject.progress} />
                        </CardContent>
                    </Card>
                </div>
                 <Card>
                    <CardHeader>
                        <CardTitle>Project Team</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         {selectedProject.team.map((member, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={member.avatarUrl} alt={member.name} data-ai-hint="person" />
                                    <AvatarFallback>{member.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{member.name}</p>
                                    <p className="text-sm text-muted-foreground">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                 </Card>
            </div>
          )}
           <DialogFooter>
                <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>Close</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Manage Team Dialog */}
       <Dialog open={isTeamDialogOpen} onOpenChange={setIsTeamDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Manage Team for {selectedProject?.title}</DialogTitle>
             <DialogDescription>Add or remove team members from this project.</DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
             <div className="space-y-2">
                 {selectedProject?.team.map((member, index) => (
                    <div key={index} className="flex items-center justify-between gap-4 rounded-lg border p-3">
                        <div className="flex items-center gap-4">
                            <Avatar>
                                <AvatarImage src={member.avatarUrl} alt={member.name} data-ai-hint="person" />
                                <AvatarFallback>{member.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{member.name}</p>
                                <p className="text-sm text-muted-foreground">{member.role}</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="text-muted-foreground">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
             </div>
             <div className="flex items-end gap-2">
                <div className="grid flex-1 gap-2">
                    <Label htmlFor="email">User Email</Label>
                    <Input id="email" type="email" placeholder="Enter team member's email" />
                </div>
                <Button>Add Member</Button>
            </div>
          </div>
           <DialogFooter>
                <Button variant="outline" onClick={() => setIsTeamDialogOpen(false)}>Done</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>

    </TooltipProvider>
  );
}

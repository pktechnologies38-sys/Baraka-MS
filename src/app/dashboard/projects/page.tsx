
'use client';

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

const kpiData = [
  { title: 'Active Projects', value: '4', icon: Briefcase, color: 'text-blue-500' },
  { title: 'Total Budget', value: '$125,500', icon: DollarSign, color: 'text-green-500' },
  { title: 'Projects Completed', value: '12', icon: CheckCircle, color: 'text-purple-500' },
  { title: 'Community Impact', value: '5,000+ People', icon: Users, color: 'text-yellow-500' },
];

const projects = [
  {
    title: 'Kabwe School Block Construction',
    category: 'Infrastructure',
    location: 'Kabwe, Central Province',
    status: 'In Progress',
    statusColor: 'bg-blue-100 text-blue-800',
    progress: 65,
    budget: 50000,
    spent: 32500,
    teamSize: 12,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'construction school',
  },
  {
    title: 'Lusaka Community Borehole',
    category: 'Water & Sanitation',
    location: 'Lusaka, Lusaka Province',
    status: 'Completed',
    statusColor: 'bg-green-100 text-green-800',
    progress: 100,
    budget: 15000,
    spent: 14800,
    teamSize: 5,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'water well',
  },
  {
    title: 'Ndola Learning Center Furnishing',
    category: 'Education',
    location: 'Ndola, Copperbelt Province',
    status: 'In Progress',
    statusColor: 'bg-blue-100 text-blue-800',
    progress: 30,
    budget: 8500,
    spent: 2500,
    teamSize: 4,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'classroom furniture',
  },
  {
    title: 'Solar Power for Chingola Clinic',
    category: 'Energy',
    location: 'Chingola, Copperbelt Province',
    status: 'Planning',
    statusColor: 'bg-yellow-100 text-yellow-800',
    progress: 10,
    budget: 35000,
    spent: 1000,
    teamSize: 3,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'solar panels',
  },
];

export default function ProjectsPage() {
  return (
    <TooltipProvider>
      <div className="flex flex-1 flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold md:text-3xl">Operations Projects</h1>
            <p className="text-muted-foreground">Track and manage infrastructure and community projects</p>
          </div>
          <div className="flex gap-2">
            <Button>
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
                        />
                    </div>
                    <Button variant="outline" className="gap-2">
                        <Filter className="h-4 w-4" />
                        Filter
                    </Button>
                     <div className="flex items-center rounded-md bg-secondary p-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 bg-background shadow"><LayoutGrid className="h-4 w-4"/></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><List className="h-4 w-4"/></Button>
                    </div>
                 </div>
            </CardHeader>
            <CardContent>
                 <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                    {projects.map((project, index) => (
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
                                            <DropdownMenuItem>Edit Project</DropdownMenuItem>
                                            <DropdownMenuItem>View Details</DropdownMenuItem>
                                            <DropdownMenuItem>Manage Team</DropdownMenuItem>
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
                                        <span>{`$${project.spent.toLocaleString()} / $${project.budget.toLocaleString()}`}</span>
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
    </TooltipProvider>
  );

    
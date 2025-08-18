
'use client';

import * as React from 'react';
import {
  MoreHorizontal,
  PlusCircle,
  Search,
  Users,
  Heart,
  ListFilter,
  FileUp,
  Eye,
  Edit,
  Trash2,
  Link as LinkIcon,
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
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const initialSponsors = [
  {
    id: 1,
    name: 'John Doe',
    joinDate: '2023-01-15',
    sponsoredStudents: 2,
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'JD',
    email: 'john.doe@example.com',
  },
  {
    id: 2,
    name: 'Jane Smith',
    joinDate: '2022-11-20',
    sponsoredStudents: 1,
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'JS',
    email: 'jane.smith@example.com',
  },
  {
    id: 3,
    name: 'William Kim',
    joinDate: '2023-05-10',
    sponsoredStudents: 3,
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'WK',
    email: 'will.kim@example.com',
  },
  {
    id: 4,
    name: 'The Gates Foundation',
    joinDate: '2021-02-28',
    sponsoredStudents: 15,
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'GF',
    email: 'contact@gatesfoundation.org',
  },
];

type Sponsor = (typeof initialSponsors)[0];

function SponsorForm({ sponsor, onSave, onCancel }: { sponsor?: Sponsor | null, onSave: (data: any) => void, onCancel: () => void }) {
    const [formData, setFormData] = React.useState({
        name: sponsor?.name || '',
        email: sponsor?.email || '',
        joinDate: sponsor?.joinDate || new Date().toISOString().split('T')[0],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
            <div className="grid gap-2">
                <Label htmlFor="name">Full Name / Organization</Label>
                <Input id="name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="email">Contact Email</Label>
                <Input id="email" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="joinDate">Join Date</Label>
                <Input id="joinDate" type="date" value={formData.joinDate} onChange={e => setFormData({...formData, joinDate: e.target.value})} required />
            </div>
            <div className="grid gap-2">
                <Label>Notes</Label>
                <Textarea placeholder="Any relevant notes about the sponsor..." />
            </div>
             <DialogFooter>
                <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                <Button type="submit">Save Changes</Button>
            </DialogFooter>
        </form>
    );
}


export default function SponsorsPage() {
    const { toast } = useToast();
    const [sponsors, setSponsors] = React.useState(initialSponsors);
    const [selectedSponsor, setSelectedSponsor] = React.useState<Sponsor | null>(null);
    const [isViewDialogOpen, setIsViewDialogOpen] = React.useState(false);
    const [isAddEditDialogOpen, setIsAddEditDialogOpen] = React.useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
    const [searchTerm, setSearchTerm] = React.useState('');

    const filteredSponsors = React.useMemo(() => {
        return sponsors.filter(sponsor =>
            sponsor.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [sponsors, searchTerm]);

    const totalSponsoredStudents = sponsors.reduce((acc, s) => acc + s.sponsoredStudents, 0);

    const kpiData = [
        { title: 'Total Sponsors', value: sponsors.length, icon: Users },
        { title: 'Sponsored Students', value: totalSponsoredStudents, icon: Heart },
    ];

    const openDialog = (dialog: 'view' | 'edit' | 'delete', sponsor: Sponsor) => {
        setSelectedSponsor(sponsor);
        if (dialog === 'view') setIsViewDialogOpen(true);
        if (dialog === 'edit') setIsAddEditDialogOpen(true);
        if (dialog === 'delete') setIsDeleteDialogOpen(true);
    };

    const handleSaveSponsor = (formData: Omit<Sponsor, 'id' | 'avatarUrl' | 'fallback' | 'sponsoredStudents'>) => {
        if(selectedSponsor) {
            // Edit
            setSponsors(sponsors.map(s => s.id === selectedSponsor.id ? {...selectedSponsor, ...formData} : s));
            toast({ title: 'Sponsor Updated', description: `${formData.name}'s profile has been updated.` });
        } else {
            // Add
            const newSponsor = { ...formData, id: Date.now(), avatarUrl: 'https://placehold.co/40x40.png', fallback: formData.name.split(' ').map(n => n[0]).join('').toUpperCase(), sponsoredStudents: 0 };
            setSponsors([newSponsor, ...sponsors]);
            toast({ title: 'Sponsor Added', description: `${formData.name} has been added to the system.` });
        }
        setIsAddEditDialogOpen(false);
        setSelectedSponsor(null);
    };

    const handleDeleteSponsor = () => {
        if (!selectedSponsor) return;
        setSponsors(sponsors.filter(s => s.id !== selectedSponsor.id));
        toast({ variant: 'destructive', title: 'Sponsor Deleted', description: `${selectedSponsor.name} has been removed.` });
        setIsDeleteDialogOpen(false);
        setSelectedSponsor(null);
    };
    
    const handleExport = (type: 'PDF' | 'CSV') => {
        toast({
            title: `Exporting to ${type}`,
            description: `Your sponsor data is being exported.`,
        });

        if (type === 'CSV') {
            const csvHeader = "ID,Name,Email,Join Date,Sponsored Students\n";
            const csvRows = filteredSponsors.map(s => 
                [s.id, `"${s.name}"`, s.email, s.joinDate, s.sponsoredStudents].join(',')
            ).join('\n');
            const csvContent = csvHeader + csvRows;
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            if (link.download !== undefined) {
                const url = URL.createObjectURL(blob);
                link.setAttribute('href', url);
                link.setAttribute('download', 'sponsors.csv');
                link.style.visibility = 'hidden';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        } else if (type === 'PDF') {
            const doc = new jsPDF();
            doc.setFontSize(18);
            doc.text('Sponsors List', 14, 22);
            doc.setFontSize(11);
            doc.setTextColor(100);
            const dateStr = `Report generated on: ${new Date().toLocaleDateString()}`;
            doc.text(dateStr, 14, 30);

            const columns = ["Name", "Email", "Join Date", "Sponsored Students"];
            const rows = filteredSponsors.map(s => [
                s.name,
                s.email,
                new Date(s.joinDate).toLocaleDateString(),
                s.sponsoredStudents
            ]);

            autoTable(doc, {
                startY: 40,
                head: [columns],
                body: rows,
                theme: 'striped',
                headStyles: { fillColor: [37, 99, 235] },
            });
            doc.save('sponsors.pdf');
        }
    };

  return (
    <div className="flex flex-1 flex-col gap-6">
       <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold md:text-3xl">Sponsor Management</h1>
          <p className="text-muted-foreground">Track and manage your valued sponsors.</p>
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
          <Button onClick={() => { setSelectedSponsor(null); setIsAddEditDialogOpen(true); }}>
            <PlusCircle className="h-4 w-4" />
            New Sponsor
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
            <CardTitle>Sponsors</CardTitle>
            <CardDescription>
              Browse and manage sponsor profiles and their contributions.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
             <div className="relative flex-1 md:grow-0">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search sponsors..."
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
             <Button variant="outline" className="gap-2">
                <ListFilter className="h-4 w-4" />
                Filter
             </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sponsor</TableHead>
                <TableHead className="hidden md:table-cell">Join Date</TableHead>
                <TableHead className="hidden md:table-cell text-center">Sponsored Students</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSponsors.map((sponsor) => (
                <TableRow key={sponsor.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border">
                        <AvatarImage src={sponsor.avatarUrl} alt={sponsor.name} data-ai-hint="person company logo"/>
                        <AvatarFallback>{sponsor.fallback}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{sponsor.name}</div>
                        <div className="text-sm text-muted-foreground">{sponsor.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{sponsor.joinDate}</TableCell>
                   <TableCell className="hidden md:table-cell text-center">{sponsor.sponsoredStudents}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onSelect={() => openDialog('view', sponsor)}>
                            <Eye className="mr-2 h-4 w-4" /> View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => openDialog('edit', sponsor)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit Sponsor
                        </DropdownMenuItem>
                         <DropdownMenuItem>
                            <LinkIcon className="mr-2 h-4 w-4" /> Assign Student
                        </DropdownMenuItem>
                         <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600" onSelect={() => openDialog('delete', sponsor)}>
                            <Trash2 className="mr-2 h-4 w-4" /> Delete Sponsor
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* View Sponsor Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Sponsor Profile</DialogTitle>
          </DialogHeader>
          {selectedSponsor && (
             <div className="space-y-4 py-4">
                <div className="flex items-center gap-4">
                    <Avatar className="h-24 w-24 border">
                        <AvatarImage src={selectedSponsor.avatarUrl} alt={selectedSponsor.name} data-ai-hint="person company logo"/>
                        <AvatarFallback>{selectedSponsor.fallback}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1">
                        <h2 className="text-2xl font-bold">{selectedSponsor.name}</h2>
                        <p className="text-muted-foreground">Joined: {selectedSponsor.joinDate}</p>
                        <Badge variant="secondary" className="w-fit">Sponsor</Badge>
                    </div>
                </div>
                <Card>
                    <CardContent className="pt-6 grid grid-cols-1 gap-4">
                        <div className="flex flex-col gap-1 rounded-lg bg-secondary/50 p-4">
                            <Label className="text-sm text-muted-foreground">Sponsored Students</Label>
                            <p className="text-2xl font-bold">{selectedSponsor.sponsoredStudents}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Sponsored Students</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            A list of students currently sponsored by {selectedSponsor.name} would appear here.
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
      
      {/* Add/Edit Sponsor Dialog */}
      <Dialog open={isAddEditDialogOpen} onOpenChange={(open) => { setIsAddEditDialogOpen(open); if(!open) setSelectedSponsor(null); }}>
          <DialogContent>
              <DialogHeader>
                  <DialogTitle>{selectedSponsor ? 'Edit Sponsor' : 'Add New Sponsor'}</DialogTitle>
                  <DialogDescription>
                      {selectedSponsor ? `Update the profile for ${selectedSponsor.name}.` : 'Enter the details for the new sponsor.'}
                  </DialogDescription>
              </DialogHeader>
              <SponsorForm sponsor={selectedSponsor} onSave={handleSaveSponsor} onCancel={() => { setIsAddEditDialogOpen(false); setSelectedSponsor(null); }} />
          </DialogContent>
      </Dialog>
      
       {/* Delete Sponsor Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <DialogTitle>Are you sure?</DialogTitle>
                <DialogDescription>
                    This action cannot be undone. This will permanently delete the sponsor profile for {selectedSponsor?.name}.
                </DialogDescription>
            </DialogHeader>
            <DialogFooter className="sm:justify-start">
                <Button type="button" variant="destructive" onClick={handleDeleteSponsor}>Delete Sponsor</Button>
                <Button type="button" variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Cancel</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
      
    </div>
  );
}

    


'use client';

import * as React from 'react';
import {
  Laptop,
  User,
  Wrench,
  CheckCircle,
  MoreHorizontal,
  PlusCircle,
  Search,
  ListFilter,
  FileUp,
  Edit,
  Trash2,
  FileText,
  FileSpreadsheet,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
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
import * as XLSX from 'xlsx';

const initialInventory = [
  {
    id: 1,
    assetTag: 'BMS-LT-001',
    type: 'Laptop',
    name: 'Dell Latitude 5490',
    assignedTo: 'Olivia Martin',
    condition: 'Good',
    notes: 'Primary admin laptop.',
    purchaseDate: '2023-01-20',
  },
  {
    id: 2,
    assetTag: 'BMS-LT-002',
    name: 'HP ProBook 450 G8',
    type: 'Laptop',
    assignedTo: 'Jackson Lee',
    condition: 'Weak Battery',
    notes: 'Battery needs replacement soon.',
    purchaseDate: '2023-01-20',
  },
  {
    id: 3,
    assetTag: 'BMS-DT-001',
    name: 'Lenovo ThinkCentre M720',
    type: 'Desktop',
    assignedTo: 'Lab PC 1',
    condition: 'Good',
    notes: 'Computer lab student PC.',
    purchaseDate: '2022-09-10',
  },
  {
    id: 4,
    assetTag: 'BMS-LT-003',
    name: 'Apple MacBook Air',
    type: 'Laptop',
    assignedTo: 'Available',
    condition: 'Broken Screen',
    notes: 'Screen cracked. Awaiting repair.',
    purchaseDate: '2022-05-15',
  },
  {
    id: 5,
    assetTag: 'BMS-DT-002',
    name: 'HP Pavilion Desktop',
    type: 'Desktop',
    assignedTo: 'Lab PC 2',
    condition: 'Good',
    notes: 'Computer lab student PC.',
    purchaseDate: '2022-09-10',
  },
   {
    id: 6,
    assetTag: 'BMS-LT-004',
    name: 'Dell Latitude 5490',
    type: 'Laptop',
    assignedTo: 'Available',
    condition: 'Dead Battery',
    notes: 'Will not hold a charge.',
    purchaseDate: '2023-01-20',
  },
];

type Device = (typeof initialInventory)[0];

const conditionColors: { [key: string]: string } = {
  Good: 'bg-green-100 text-green-800',
  'Weak Battery': 'bg-yellow-100 text-yellow-800',
  'Broken Screen': 'bg-red-100 text-red-800',
  'Dead Battery': 'bg-red-100 text-red-800',
  Repair: 'bg-orange-100 text-orange-800',
};

function DeviceForm({ device, onSave, onCancel }: { device?: Device | null, onSave: (data: any) => void, onCancel: () => void }) {
    const [formData, setFormData] = React.useState({
        name: device?.name || '',
        type: device?.type || 'Laptop',
        assetTag: device?.assetTag || '',
        purchaseDate: device?.purchaseDate || new Date().toISOString().split('T')[0],
        assignedTo: device?.assignedTo || 'Available',
        condition: device?.condition || 'Good',
        notes: device?.notes || ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="name">Device Name</Label>
                    <Input id="name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="type">Type</Label>
                    <Select value={formData.type} onValueChange={value => setFormData({...formData, type: value})}>
                        <SelectTrigger id="type">
                            <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Laptop">Laptop</SelectItem>
                            <SelectItem value="Desktop">Desktop</SelectItem>
                            <SelectItem value="Tablet">Tablet</SelectItem>
                             <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="assetTag">Asset Tag</Label>
                    <Input id="assetTag" value={formData.assetTag} onChange={e => setFormData({...formData, assetTag: e.target.value})} required />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="purchaseDate">Purchase Date</Label>
                    <Input id="purchaseDate" type="date" value={formData.purchaseDate} onChange={e => setFormData({...formData, purchaseDate: e.target.value})} required />
                </div>
            </div>
             <div className="grid grid-cols-2 gap-4">
                 <div className="grid gap-2">
                    <Label htmlFor="condition">Condition</Label>
                    <Select value={formData.condition} onValueChange={value => setFormData({...formData, condition: value})}>
                        <SelectTrigger id="condition">
                            <SelectValue placeholder="Select condition" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Good">Good</SelectItem>
                            <SelectItem value="Weak Battery">Weak Battery</SelectItem>
                            <SelectItem value="Broken Screen">Broken Screen</SelectItem>
                            <SelectItem value="Dead Battery">Dead Battery</SelectItem>
                            <SelectItem value="Repair">Needs Repair</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="assignedTo">Assigned To</Label>
                    <Input id="assignedTo" value={formData.assignedTo} onChange={e => setFormData({...formData, assignedTo: e.target.value})} required />
                </div>
            </div>

            <div className="grid gap-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} placeholder="Any relevant notes about the device..." />
            </div>
             <DialogFooter className="pt-4">
                <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                <Button type="submit">Save Device</Button>
            </DialogFooter>
        </form>
    );
}

export default function ComputerLabPage() {
    const { toast } = useToast();
    const [inventory, setInventory] = React.useState(initialInventory);
    const [selectedDevice, setSelectedDevice] = React.useState<Device | null>(null);
    const [isAddEditDialogOpen, setIsAddEditDialogOpen] = React.useState(false);
    const [searchTerm, setSearchTerm] = React.useState('');
    const [conditionFilters, setConditionFilters] = React.useState<string[]>([]);
    
    const uniqueConditions = [...new Set(initialInventory.map(d => d.condition))];
    
    const filteredInventory = React.useMemo(() => {
        return inventory.filter(device => {
            const searchLower = searchTerm.toLowerCase();
            const matchesSearch = 
                device.name.toLowerCase().includes(searchLower) ||
                device.assetTag.toLowerCase().includes(searchLower) ||
                device.assignedTo.toLowerCase().includes(searchLower);
            
            const matchesCondition = conditionFilters.length === 0 || conditionFilters.includes(device.condition);

            return matchesSearch && matchesCondition;
        });
    }, [inventory, searchTerm, conditionFilters]);
    
    const kpiData = React.useMemo(() => [
        { title: 'Total Devices', value: inventory.length, icon: Laptop },
        { title: 'Assigned to Staff', value: inventory.filter(d => d.assignedTo !== 'Available' && !d.assignedTo.startsWith('Lab PC')).length, icon: User },
        { title: 'Good Condition', value: inventory.filter(d => d.condition === 'Good').length, icon: CheckCircle },
        { title: 'Needs Repair', value: inventory.filter(d => d.condition !== 'Good').length, icon: Wrench },
    ], [inventory]);

    const handleSaveDevice = (formData: Omit<Device, 'id'>) => {
        if (selectedDevice) {
            setInventory(inventory.map(dev => dev.id === selectedDevice.id ? { ...selectedDevice, ...formData } : dev));
            toast({ title: 'Device Updated', description: `Device ${formData.assetTag} has been updated.` });
        } else {
            const newDevice: Device = { ...formData, id: Date.now() };
            setInventory([newDevice, ...inventory]);
            toast({ title: 'Device Added', description: `Device ${formData.assetTag} has been added to the inventory.` });
        }
        setIsAddEditDialogOpen(false);
        setSelectedDevice(null);
    };
    
    const handleDelete = (device: Device) => {
      if(confirm(`Are you sure you want to delete "${device.name} (${device.assetTag})"?`)) {
        setInventory(inventory.filter(d => d.id !== device.id));
        toast({ variant: 'destructive', title: 'Device Deleted', description: `Device "${device.name}" has been removed.`});
      }
    };
    
    const handleExport = (type: 'PDF' | 'Excel') => {
        toast({
            title: `Exporting to ${type}`,
            description: `Your inventory is being exported.`,
        });

        const columns = ["Asset Tag", "Device Name", "Type", "Assigned To", "Condition", "Purchase Date", "Notes"];
        const rows = filteredInventory.map(device => [
            device.assetTag,
            device.name,
            device.type,
            device.assignedTo,
            device.condition,
            device.purchaseDate,
            device.notes
        ]);

        if (type === 'PDF') {
            const doc = new jsPDF();
            doc.setFontSize(18);
            doc.text('Computer Lab Inventory', 14, 22);
            doc.setFontSize(11);
            doc.setTextColor(100);
            const dateStr = `Report generated on: ${new Date().toLocaleDateString()}`;
            doc.text(dateStr, 14, 30);

            autoTable(doc, {
                startY: 40,
                head: [columns],
                body: rows,
                theme: 'striped',
                headStyles: { fillColor: [37, 99, 235] },
            });
            doc.save('computer-lab-inventory.pdf');
        } else if (type === 'Excel') {
            const worksheet = XLSX.utils.json_to_sheet(
                filteredInventory.map(d => ({
                    "Asset Tag": d.assetTag,
                    "Device Name": d.name,
                    "Type": d.type,
                    "Assigned To": d.assignedTo,
                    "Condition": d.condition,
                    "Purchase Date": d.purchaseDate,
                    "Notes": d.notes,
                }))
            );
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, 'Inventory');
            XLSX.writeFile(workbook, 'computer-lab-inventory.xlsx');
        }
    };

    const toggleFilter = (filterList: string[], setFilterList: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
        setFilterList(
            filterList.includes(value)
                ? filterList.filter(item => item !== value)
                : [...filterList, value]
        );
    };

    return (
        <div className="flex flex-1 flex-col gap-6">
             <div className="flex items-center justify-between">
                <div>
                <h1 className="text-2xl font-semibold md:text-3xl">Computer Lab Inventory</h1>
                <p className="text-muted-foreground">Track and manage all computer equipment.</p>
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
                            <DropdownMenuItem onSelect={() => handleExport('Excel')}>
                                <FileSpreadsheet className="mr-2 h-4 w-4" />
                                Export to Excel
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <Button onClick={() => { setSelectedDevice(null); setIsAddEditDialogOpen(true); }}>
                        <PlusCircle className="h-4 w-4" />
                        Add Device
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
                        <CardTitle>All Devices</CardTitle>
                        <CardDescription>
                            A detailed list of all devices in the computer lab.
                        </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative flex-1 md:grow-0">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search devices..."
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
                            <DropdownMenuLabel>Filter by Condition</DropdownMenuLabel>
                            <DropdownMenuSeparator/>
                            {uniqueConditions.map(condition => (
                                <DropdownMenuCheckboxItem key={condition} checked={conditionFilters.includes(condition)} onCheckedChange={() => toggleFilter(conditionFilters, setConditionFilters, condition)}>
                                    {condition}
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
                                <TableHead>Device</TableHead>
                                <TableHead>Asset Tag</TableHead>
                                <TableHead>Assigned To</TableHead>
                                <TableHead>Condition</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredInventory.map((device) => (
                                <TableRow key={device.id}>
                                <TableCell>
                                    <div className="font-medium">{device.name}</div>
                                    <div className="text-sm text-muted-foreground">{device.type}</div>
                                </TableCell>
                                <TableCell>{device.assetTag}</TableCell>
                                <TableCell>{device.assignedTo}</TableCell>
                                <TableCell>
                                    <Badge variant="secondary" className={conditionColors[device.condition] || 'bg-gray-100 text-gray-800'}>
                                        {device.condition}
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
                                        <DropdownMenuItem onSelect={() => { setSelectedDevice(device); setIsAddEditDialogOpen(true); }}>
                                            <Edit className="mr-2 h-4 w-4" /> Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <User className="mr-2 h-4 w-4" /> Assign
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <Wrench className="mr-2 h-4 w-4" /> Mark for Repair
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem className="text-red-600" onSelect={() => handleDelete(device)}>
                                            <Trash2 className="mr-2 h-4 w-4" /> Delete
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

            <Dialog open={isAddEditDialogOpen} onOpenChange={(open) => { setIsAddEditDialogOpen(open); if (!open) setSelectedDevice(null); }}>
                <DialogContent className="sm:max-w-xl">
                    <DialogHeader>
                        <DialogTitle>{selectedDevice ? 'Edit Device' : 'Add New Device'}</DialogTitle>
                        <DialogDescription>
                            {selectedDevice ? `Update details for ${selectedDevice.name}.` : 'Enter the details for the new device.'}
                        </DialogDescription>
                    </DialogHeader>
                    <DeviceForm device={selectedDevice} onSave={handleSaveDevice} onCancel={() => { setIsAddEditDialogOpen(false); setSelectedDevice(null); }} />
                </DialogContent>
            </Dialog>

        </div>
    );
}

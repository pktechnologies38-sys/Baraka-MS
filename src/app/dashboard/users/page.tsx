
'use client';

import * as React from 'react';
import {
  MoreHorizontal,
  PlusCircle,
  Shield,
  Eye,
  Edit,
  Trash2,
  Users,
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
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
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';

const initialUsers = [
  {
    id: 1,
    name: 'Olivia Martin',
    email: 'olivia.martin@example.com',
    role: 'Admin',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'OM',
  },
  {
    id: 2,
    name: 'Jackson Lee',
    email: 'jackson.lee@example.com',
    role: 'Coordinator',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'JL',
  },
  {
    id: 3,
    name: 'Isabella Nguyen',
    email: 'isabella.nguyen@example.com',
    role: 'Volunteer',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'IN',
  },
  {
    id: 4,
    name: 'William Kim',
    email: 'will@example.com',
    role: 'Sponsor',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'WK',
  },
  {
    id: 5,
    name: 'Sofia Davis',
    email: 'sofia.davis@example.com',
    role: 'Coordinator',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'SD',
  },
];

const allPossiblePermissions = [
    'View Dashboard',
    'Manage Students',
    'Manage Sponsors',
    'Manage Activities',
    'Manage Projects',
    'Manage Users',
    'Manage Reports',
    'Manage Settings',
    'Manage Finances',
    'View All Pages',
    'View Sponsored Students',
    'View Updates',
    'View Assigned Activities',
    'Log Hours',
    'View Students',
    'Manage Grades',
    'Manage Teachers',
    'Manage Inventory',
    'Assist Education Manager',
];

const initialRolePermissions = {
    'Admin': ['View/Edit All Pages', 'Manage Users', 'Manage Settings', 'Manage Projects', 'Manage Finances'],
    'Coordinator': ['View Dashboard', 'Manage Students', 'Manage Activities', 'View Reports'],
    'Sponsor': ['View Sponsored Students', 'View Updates'],
    'Volunteer': ['View Assigned Activities', 'Log Hours'],
    'Teacher': ['View Students', 'Manage Grades', 'View Activities'],
    'Education Manager': ['Manage Students', 'Manage Teachers', 'Manage Activities', 'View Reports'],
    'Operations Manager': ['Manage Projects', 'Manage Inventory', 'View Reports'],
    'Deputy Education Manager': ['Assist Education Manager', 'View Students', 'View Activities'],
    'HR/Sponsorship Manager': ['Manage Sponsors', 'Manage Users', 'View Students'],
    'Director': ['View All Pages', 'View Reports', 'Manage Finances'],
};

type User = (typeof initialUsers)[0];
type Role = keyof typeof initialRolePermissions;

function UserForm({ user, onSave, onCancel }: { user?: User | null, onSave: (user: Omit<User, 'id' | 'avatarUrl' | 'fallback'>) => void, onCancel: () => void }) {
  const [formData, setFormData] = React.useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'Volunteer',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  
  return (
     <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="John Doe" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="user@example.com" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="role">Role</Label>
          <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(initialRolePermissions).map(role => (
                 <SelectItem key={role} value={role}>{role}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
          <Button type="submit">Save User</Button>
        </DialogFooter>
      </form>
  )
}


export default function UsersPage() {
  const [users, setUsers] = React.useState(initialUsers);
  const [rolePermissions, setRolePermissions] = React.useState(initialRolePermissions);
  const [selectedUser, setSelectedUser] = React.useState<User | null>(null);
  const [isAddUserDialogOpen, setIsAddUserDialogOpen] = React.useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = React.useState(false);
  const [isRolesDialogOpen, setIsRolesDialogOpen] = React.useState(false);
  const { toast } = useToast();

  const handleAddUser = (newUser: Omit<User, 'id' | 'avatarUrl' | 'fallback'>) => {
    const fallback = newUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
    setUsers([...users, { ...newUser, id: users.length + 1, avatarUrl: 'https://placehold.co/40x40.png', fallback  }]);
    setIsAddUserDialogOpen(false);
    toast({ title: "User Added", description: "The new user has been successfully created." });
  };
  
  const handleEditUser = (updatedUser: Omit<User, 'id' | 'avatarUrl' | 'fallback'>) => {
    if (!selectedUser) return;
    const fallback = updatedUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
    setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...updatedUser, fallback } : u));
    setIsEditDialogOpen(false);
    setSelectedUser(null);
    toast({ title: "User Updated", description: "The user's information has been successfully updated." });
  };

  const handleDeleteUser = () => {
    if (!selectedUser) return;
    setUsers(users.filter(u => u.id !== selectedUser.id));
    setIsDeleteDialogOpen(false);
    setSelectedUser(null);
    toast({ variant: 'destructive', title: "User Deleted", description: "The user has been permanently removed." });
  };

  const openDialog = (dialog: 'view' | 'edit' | 'delete', user: User) => {
    setSelectedUser(user);
    if(dialog === 'view') setIsViewDialogOpen(true);
    if(dialog === 'edit') setIsEditDialogOpen(true);
    if(dialog === 'delete') setIsDeleteDialogOpen(true);
  }

  const handleSavePermissions = (newPermissions: typeof initialRolePermissions) => {
    setRolePermissions(newPermissions);
    setIsRolesDialogOpen(false);
    toast({ title: "Roles Updated", description: "Permissions have been successfully updated for all roles." });
  };

  return (
    <>
      <div className="flex flex-1 flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold md:text-3xl">User Management</h1>
            <p className="text-muted-foreground">Manage your organization's users and their roles.</p>
          </div>
          <div className="flex gap-2">
             <Button variant="outline" className="gap-1" onClick={() => setIsRolesDialogOpen(true)}>
                <Shield className="h-4 w-4" />
                Manage Roles
            </Button>
            <Button className="gap-1" onClick={() => setIsAddUserDialogOpen(true)}>
              <PlusCircle className="h-4 w-4" />
              New User
            </Button>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Users</CardTitle>
            <CardDescription>
              Manage your organization's users and their roles.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.email}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="avatar" />
                          <AvatarFallback>{user.fallback}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-0.5">
                          <div className="font-medium">{user.name}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.role === 'Admin' ? 'default' : 'secondary'}>{user.role}</Badge>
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
                          <DropdownMenuItem onSelect={() => openDialog('view', user)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onSelect={() => openDialog('edit', user)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600" onSelect={() => openDialog('delete', user)}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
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
      </div>
      
      {/* Add User Dialog */}
      <Dialog open={isAddUserDialogOpen} onOpenChange={setIsAddUserDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
            <DialogDescription>
              Enter the details for the new user. An invitation will be sent to their email.
            </DialogDescription>
          </DialogHeader>
          <UserForm onSave={handleAddUser} onCancel={() => setIsAddUserDialogOpen(false)} />
        </DialogContent>
      </Dialog>
      
      {/* Edit User Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>
              Update the details for {selectedUser?.name}.
            </DialogDescription>
          </DialogHeader>
          <UserForm user={selectedUser} onSave={handleEditUser} onCancel={() => setIsEditDialogOpen(false)} />
        </DialogContent>
      </Dialog>

      {/* View User Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>User Profile</DialogTitle>
          </DialogHeader>
          {selectedUser && (
             <div className="space-y-4 py-4">
                <div className="flex items-center gap-4">
                    <Avatar className="h-24 w-24 border">
                        <AvatarImage src={selectedUser.avatarUrl} alt={selectedUser.name} data-ai-hint="avatar"/>
                        <AvatarFallback>{selectedUser.fallback}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1">
                        <h2 className="text-2xl font-bold">{selectedUser.name}</h2>
                        <p className="text-muted-foreground">{selectedUser.email}</p>
                        <Badge variant="secondary" className="w-fit">{selectedUser.role}</Badge>
                    </div>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Shield className="h-5 w-5" />
                            Role Permissions
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                            {(rolePermissions[selectedUser.role as Role] || []).map((permission) => (
                                <li key={permission}>{permission}</li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
          )}
           <DialogFooter>
                <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>Close</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Delete User Alert Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the user account for {selectedUser?.name} and remove their data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedUser(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteUser}>Delete User</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Manage Roles Dialog */}
      <Dialog open={isRolesDialogOpen} onOpenChange={setIsRolesDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Manage Roles & Permissions</DialogTitle>
            <DialogDescription>
              Define the permissions for each user role in the system.
            </DialogDescription>
          </DialogHeader>
          <RolePermissionsForm 
            initialPermissions={rolePermissions}
            onSave={handleSavePermissions}
            onCancel={() => setIsRolesDialogOpen(false)}
           />
        </DialogContent>
      </Dialog>
    </>
  );
}

function RolePermissionsForm({ initialPermissions, onSave, onCancel }: { initialPermissions: typeof initialRolePermissions, onSave: (data: any) => void, onCancel: () => void }) {
    const [permissions, setPermissions] = React.useState(initialPermissions);
    const [selectedRole, setSelectedRole] = React.useState<Role>(Object.keys(initialPermissions)[0] as Role);

    const handlePermissionChange = (permission: string, checked: boolean) => {
        setPermissions(prev => {
            const currentPermissions = prev[selectedRole] || [];
            const newPermissions = checked
                ? [...currentPermissions, permission]
                : currentPermissions.filter(p => p !== permission);
            return {
                ...prev,
                [selectedRole]: newPermissions
            };
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(permissions);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
            <div className="grid gap-4 md:grid-cols-3">
                <div className="md:col-span-1">
                    <Label htmlFor="role-select">Select Role</Label>
                    <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as Role)}>
                        <SelectTrigger id="role-select">
                            <SelectValue placeholder="Select a role to edit" />
                        </SelectTrigger>
                        <SelectContent>
                            {Object.keys(permissions).map(role => (
                                <SelectItem key={role} value={role}>{role}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Separator />
            
            <div>
              <h3 className="text-lg font-medium mb-4">Permissions for {selectedRole}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[40vh] overflow-y-auto p-1">
                  {allPossiblePermissions.map(permission => (
                      <div key={permission} className="flex items-center space-x-2">
                          <Checkbox 
                              id={`perm-${permission.replace(/\s/g, '-')}`}
                              checked={permissions[selectedRole]?.includes(permission)}
                              onCheckedChange={(checked) => handlePermissionChange(permission, !!checked)}
                          />
                          <Label htmlFor={`perm-${permission.replace(/\s/g, '-')}`} className="font-normal text-sm">
                              {permission}
                          </Label>
                      </div>
                  ))}
              </div>
            </div>

            <DialogFooter>
                <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                <Button type="submit">Save Permissions</Button>
            </DialogFooter>
        </form>
    )
}

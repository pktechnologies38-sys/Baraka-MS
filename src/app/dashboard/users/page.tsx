'use client';

import {
  MoreHorizontal,
  PlusCircle,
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

const users = [
  {
    name: 'Olivia Martin',
    email: 'olivia.martin@example.com',
    role: 'Admin',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'OM',
  },
  {
    name: 'Jackson Lee',
    email: 'jackson.lee@example.com',
    role: 'Coordinator',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'JL',
  },
  {
    name: 'Isabella Nguyen',
    email: 'isabella.nguyen@example.com',
    role: 'Volunteer',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'IN',
  },
  {
    name: 'William Kim',
    email: 'will@example.com',
    role: 'Sponsor',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'WK',
  },
  {
    name: 'Sofia Davis',
    email: 'sofia.davis@example.com',
    role: 'Coordinator',
    avatarUrl: 'https://placehold.co/40x40.png',
    fallback: 'SD',
  },
];


export default function UsersPage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold md:text-3xl">User Management</h1>
        <Button className="gap-1">
          <PlusCircle className="h-4 w-4" />
          New User
        </Button>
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
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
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
  );
}

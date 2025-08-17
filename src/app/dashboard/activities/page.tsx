import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

export default function ActivitiesPage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold md:text-3xl">Activities</h1>
        <Button className="gap-1">
          <PlusCircle className="h-4 w-4" />
          New Activity
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Manage Activities</CardTitle>
          <CardDescription>
            This section is under construction. Here you will be able to create, view, and manage all learning center activities.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">Activity list will be displayed here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

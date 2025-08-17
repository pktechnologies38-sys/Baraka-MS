import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Download } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
       <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold md:text-3xl">Reports</h1>
        <Button className="gap-1">
          <Download className="h-4 w-4" />
          Export All
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Generate Reports</CardTitle>
          <CardDescription>
            This section is under construction. Here you will be able to generate and export custom reports in various formats.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">Reporting tools will be available here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

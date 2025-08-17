'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const chartData = [
  { month: 'January', sponsored: 18, new: 5 },
  { month: 'February', sponsored: 20, new: 7 },
  { month: 'March', sponsored: 22, new: 6 },
  { month: 'April', sponsored: 27, new: 10 },
  { month: 'May', sponsored: 25, new: 8 },
  { month: 'June', sponsored: 32, new: 12 },
];

const chartConfig = {
  sponsored: {
    label: 'Total Sponsored',
    color: 'hsl(var(--chart-1))',
  },
  new: {
    label: 'New Sponsors',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function SponsorshipChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Sponsorship Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart data={chartData} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="sponsored"
              fill="var(--color-sponsored)"
              radius={4}
            />
            <Bar dataKey="new" fill="var(--color-new)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

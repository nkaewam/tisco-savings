"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "Jan", balance: 50000 },
  { month: "Feb", balance: 55000 },
  { month: "Mar", balance: 62000 },
  { month: "Apr", balance: 70000 },
  { month: "May", balance: 78000 },
  { month: "Jun", balance: 85000 },
  { month: "Jul", balance: 92000 },
  { month: "Aug", balance: 105000 },
  { month: "Sep", balance: 118000 },
  { month: "Oct", balance: 125000 },
  { month: "Nov", balance: 138000 },
  { month: "Dec", balance: 150000 },
]

const chartConfig = {
  balance: {
    label: "Total Wealth",
    color: "var(--primary)",
  },
} satisfies ChartConfig

export function WealthGraph() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Cumulative Wealth Growth</CardTitle>
        <CardDescription>
          Tracking your wealth potential over the last 12 months.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
              top: 12,
              bottom: 12,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" strokeOpacity={0.1} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `฿${(value / 1000).toFixed(0)}k`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Line
              dataKey="balance"
              type="monotone"
              stroke="var(--color-balance)"
              strokeWidth={3}
              dot={false}
              activeDot={{
                r: 6,
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

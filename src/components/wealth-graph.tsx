"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { month: "Jan", wealth: 100000 },
  { month: "Feb", wealth: 105000 },
  { month: "Mar", wealth: 112000 },
  { month: "Apr", wealth: 118000 },
  { month: "May", wealth: 125000 },
  { month: "Jun", wealth: 132000 },
  { month: "Jul", wealth: 140000 },
  { month: "Aug", wealth: 148000 },
  { month: "Sep", wealth: 155000 },
  { month: "Oct", wealth: 165000 },
  { month: "Nov", wealth: 172000 },
  { month: "Dec", wealth: 185000 },
]

const chartConfig = {
  wealth: {
    label: "Cumulative Wealth",
    color: "var(--tisco-blue)",
  },
} satisfies ChartConfig

export function WealthGraph() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-tisco-blue">Cumulative Wealth Growth</CardTitle>
        <CardDescription>Your total savings and investments over the last 12 months</CardDescription>
      </CardHeader>
      <CardContent className="pb-4">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                tickFormatter={(value) => `฿${(value / 1000).toLocaleString()}k`}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="wealth"
                stroke="var(--tisco-blue)"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, fill: "var(--tisco-blue)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

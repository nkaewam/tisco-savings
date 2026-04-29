"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Plus, Minus } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const annualReturnRate = 0.05 // 5%

export function DCAProjection() {
  const [monthlyContribution, setMonthlyContribution] = React.useState(5000)

  const chartData = React.useMemo(() => {
    const data = []
    const monthlyRate = annualReturnRate / 12

    for (let year = 1; year <= 5; year++) {
      const months = year * 12
      const totalInvested = monthlyContribution * months
      // FV = P * [((1 + r)^n - 1) / r]
      const marketValue = monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)

      data.push({
        year: `Year ${year}`,
        invested: Math.round(totalInvested),
        marketValue: Math.round(marketValue),
      })
    }
    return data
  }, [monthlyContribution])

  const chartConfig = {
    invested: {
      label: "Total Invested",
      color: "var(--muted-foreground)",
    },
    marketValue: {
      label: "Market Value",
      color: "var(--primary)",
    },
  } satisfies ChartConfig

  const increment = () => setMonthlyContribution((prev) => prev + 1000)
  const decrement = () => setMonthlyContribution((prev) => Math.max(0, prev - 1000))

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Your Wealth Potential</CardTitle>
        <CardDescription>
          Visualize your 5-year DCA growth potential.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="flex flex-col gap-4">
          <Label htmlFor="contribution">Monthly Contribution (THB)</Label>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={decrement}
              className="shrink-0"
            >
              <Minus className="h-4 w-4" />
              <span className="sr-only">Decrease</span>
            </Button>
            <div className="relative flex-1">
              <Input
                id="contribution"
                type="number"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                className="pr-12 text-lg font-bold"
              />
              <div className="absolute inset-y-0 right-3 flex items-center text-sm font-medium text-muted-foreground pointer-events-none">
                THB
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={increment}
              className="shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span className="sr-only">Increase</span>
            </Button>
          </div>
        </div>

        <ChartContainer config={chartConfig} className="h-[350px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} strokeOpacity={0.1} />
            <XAxis
              dataKey="year"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tickFormatter={(value) => `฿${(value / 1000).toFixed(0)}k`}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="invested"
              fill="var(--color-invested)"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="marketValue"
              fill="var(--color-marketValue)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Projected growth based on a 5% annual return rate.
        </div>
        <div className="leading-none text-muted-foreground">
          Market values are estimates and subject to market fluctuations.
        </div>
      </CardFooter>
    </Card>
  )
}

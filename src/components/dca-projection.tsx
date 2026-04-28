"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { Plus, Minus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const ANNUAL_RETURN = 0.07 // 7% annual return
const PERIOD_YEARS = 5

export function DcaProjection() {
  const [monthlyContribution, setMonthlyContribution] = React.useState(5000)

  const projection = React.useMemo(() => {
    const monthlyRate = ANNUAL_RETURN / 12
    const totalMonths = PERIOD_YEARS * 12
    
    // Total Invested = P * n
    const totalInvested = monthlyContribution * totalMonths
    
    // Future Value = P * (((1 + r)^n - 1) / r)
    const futureValue = monthlyContribution * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate)
    
    return {
      invested: totalInvested,
      marketValue: futureValue,
    }
  }, [monthlyContribution])

  const chartData = [
    { name: "Total Invested", value: projection.invested, fill: "var(--tisco-blue)" },
    { name: "Potential Market Value", value: projection.marketValue, fill: "var(--tisco-red)" },
  ]

  const chartConfig = {
    value: {
      label: "Value",
    },
    invested: {
      label: "Total Invested",
      color: "var(--tisco-blue)",
    },
    marketValue: {
      label: "Potential Market Value",
      color: "var(--tisco-red)",
    },
  } satisfies ChartConfig

  const adjustContribution = (amount: number) => {
    setMonthlyContribution((prev) => Math.max(1000, prev + amount))
  }

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="text-tisco-blue">Your Wealth Potential</CardTitle>
        <CardDescription>
          See how your wealth could grow after {PERIOD_YEARS} years of DCA
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-2">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="contribution" className="text-sm font-medium">
              Monthly Contribution (THB)
            </Label>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => adjustContribution(-1000)}
                className="shrink-0 h-10 w-10 border-tisco-blue text-tisco-blue hover:bg-tisco-blue hover:text-white"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                id="contribution"
                type="number"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                className="text-center font-bold text-lg h-10 border-tisco-blue"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => adjustContribution(1000)}
                className="shrink-0 h-10 w-10 border-tisco-blue text-tisco-blue hover:bg-tisco-blue hover:text-white"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Total Invested</p>
              <p className="text-xl font-bold text-tisco-blue">
                ฿{projection.invested.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Market Value (est.)</p>
              <p className="text-xl font-bold text-tisco-red">
                ฿{projection.marketValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
            </div>
          </div>

          <ChartContainer config={chartConfig} className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: -20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" hide />
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <Bar dataKey="value" radius={5}>
                  <LabelList 
                    dataKey="name" 
                    position="insideLeft" 
                    offset={8} 
                    className="fill-white font-medium text-[10px]"
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <p className="text-[10px] text-muted-foreground italic">
          * Calculation assumes an estimated 7% annual return. Past performance does not guarantee future results.
        </p>
      </CardFooter>
    </Card>
  )
}

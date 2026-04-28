import { WealthGraph } from "@/components/wealth-graph"
import { DcaProjection } from "@/components/dca-projection"
import { TransferHistory } from "@/components/transfer-history"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Wallet, ArrowUpRight } from "lucide-react"

export default function DashPage() {
  return (
    <div className="min-h-screen bg-[#F4F4F9] p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-tisco-blue/10 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-tisco-blue tracking-tight">Savings Sprint</h1>
            <p className="text-muted-foreground mt-1 font-medium">TISCO My Wealth Dashboard</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 px-4 rounded-full shadow-sm border border-tisco-blue/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-semibold text-tisco-blue uppercase tracking-wider">Active Sprint</span>
            </div>
          </div>
        </div>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-l-4 border-l-tisco-blue shadow-md">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="bg-tisco-blue/10 p-3 rounded-xl">
                <Wallet className="w-6 h-6 text-tisco-blue" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Balance</p>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-2xl font-bold text-tisco-blue">฿185,000</h3>
                  <span className="text-xs font-bold text-green-600 flex items-center">
                    <ArrowUpRight className="w-3 h-3" /> +12%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-tisco-red shadow-md">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="bg-tisco-red/10 p-3 rounded-xl">
                <TrendingUp className="w-6 h-6 text-tisco-red" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Monthly Savings</p>
                <h3 className="text-2xl font-bold text-tisco-blue">฿15,000</h3>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500 shadow-md">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-xl">
                <ArrowUpRight className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Savings Goal</p>
                <h3 className="text-2xl font-bold text-tisco-blue">74%</h3>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cumulative Wealth Graph - Full Width equivalent in this grid (2/3) */}
          <div className="lg:col-span-2">
            <WealthGraph />
          </div>
          
          {/* DCA Projection Tool (1/3) */}
          <div className="lg:col-span-1">
            <DcaProjection />
          </div>
        </div>

        {/* History and Other Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <TransferHistory />
          </div>
          <div className="lg:col-span-2">
            {/* Placeholder for future expansion or another insight card */}
            <Card className="h-full border-dashed border-2 border-tisco-blue/10 bg-transparent flex items-center justify-center p-12">
              <div className="text-center">
                <p className="text-muted-foreground font-medium">Coming Soon: Personalized Insights</p>
                <p className="text-xs text-muted-foreground/60 mt-1 italic">We're analyzing your savings patterns...</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Footer Branding */}
        <div className="pt-8 flex justify-center opacity-40">
          <div className="flex items-center gap-4">
            <span className="text-lg font-black italic tracking-tighter text-tisco-blue">TISCO</span>
            <div className="w-[1px] h-4 bg-tisco-blue" />
            <span className="text-sm font-bold text-tisco-red uppercase tracking-widest">My Wealth</span>
          </div>
        </div>
      </div>
    </div>
  )
}

import { WealthGraph } from "@/components/wealth-graph"
import { DCAProjection } from "@/components/dca-projection"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default function DashPage() {
  return (
    <main className="min-h-screen bg-[#F4F4F9] p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header Section */}
        <header className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00337C]">
              <span className="text-xl font-bold text-white">T</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#00337C]">
                TISCO My Wealth
              </h1>
              <p className="text-sm font-medium text-muted-foreground">
                Strategic Savings Sprint
              </p>
            </div>
          </div>
          <Separator className="mt-4" />
        </header>

        {/* Overview Badges */}
        <section className="flex flex-wrap gap-4">
          <div className="rounded-xl bg-white p-4 shadow-sm border border-border/50 flex flex-col gap-1 min-w-[160px]">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Net Worth
            </span>
            <span className="text-xl font-bold text-[#00337C]">฿2,450,000</span>
            <Badge variant="secondary" className="w-fit text-[10px] font-bold bg-emerald-50 text-emerald-700 border-emerald-100">
              +12.5% YTD
            </Badge>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm border border-border/50 flex flex-col gap-1 min-w-[160px]">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Monthly Savings
            </span>
            <span className="text-xl font-bold text-[#00337C]">฿25,000</span>
            <Badge variant="secondary" className="w-fit text-[10px] font-bold bg-blue-50 text-blue-700 border-blue-100">
              On Track
            </Badge>
          </div>
        </section>

        {/* Wealth Graph Section */}
        <section>
          <WealthGraph />
        </section>

        {/* Tools Section */}
        <section className="grid gap-8 md:grid-cols-1">
          <DCAProjection />
        </section>

        {/* Footer info */}
        <footer className="pt-8 text-center text-xs text-muted-foreground">
          <p>© 2024 TISCO Financial Group Public Company Limited. All rights reserved.</p>
        </footer>
      </div>
    </main>
  )
}

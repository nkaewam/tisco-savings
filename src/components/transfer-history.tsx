"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Maximize2, ReceiptText } from "lucide-react"
import Image from "next/image"

const SLIPS = [
  "/slips/slip1.png",
  "/slips/slip2.png",
  "/slips/slip3.png",
  "/slips/slip4.png",
  "/slips/slip5.png",
  "/slips/slip6.png",
]

export function TransferHistory() {
  return (
    <Card className="h-full border-tisco-blue/10 shadow-lg overflow-hidden flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="flex items-center gap-2">
          <div className="bg-tisco-blue/10 p-2 rounded-lg">
            <ReceiptText className="w-5 h-5 text-tisco-blue" />
          </div>
          <CardTitle className="text-xl font-bold text-tisco-blue">Wire Transfer Proof</CardTitle>
        </div>
        
        <Dialog>
          <DialogTrigger
            render={
              <Button variant="ghost" size="sm" className="text-tisco-blue hover:text-tisco-red hover:bg-tisco-red/5">
                <Maximize2 className="w-4 h-4 mr-2" />
                Expand
              </Button>
            }
          />
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-tisco-blue mb-4">Transaction History</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {SLIPS.map((slip, i) => (
                <div key={i} className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-tisco-blue/10 shadow-sm transition-all hover:shadow-md hover:scale-[1.02]">
                  <Image
                    src={slip}
                    alt={`Payment Slip ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-white text-xs font-medium">Transaction {1000 + i}</p>
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      
      <CardContent className="flex-1 p-6 pt-0">
        <div className="grid grid-cols-3 gap-4 h-full min-h-[180px]">
          {SLIPS.slice(0, 3).map((slip, i) => (
            <div key={i} className="group relative rounded-xl overflow-hidden border border-tisco-blue/10 shadow-sm transition-all hover:shadow-md">
              <Image
                src={slip}
                alt={`Payment Slip ${i + 1}`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-tisco-blue/5 group-hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-4 text-center font-medium italic">
          Showing last 3 successful transfers
        </p>
      </CardContent>
    </Card>
  )
}

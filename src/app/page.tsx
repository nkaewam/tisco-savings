"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { TrendingUp, Lock, User, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username === "admin" && password === "admin123") {
      router.push("/dash")
    } else {
      setError("Invalid username or password")
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F4F9] flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center items-center gap-3">
            <span className="text-4xl font-black italic tracking-tighter text-tisco-blue">TISCO</span>
            <div className="w-[2px] h-8 bg-tisco-blue" />
            <span className="text-xl font-bold text-tisco-red uppercase tracking-widest">My Wealth</span>
          </div>
          <h1 className="text-4xl font-extrabold text-tisco-blue tracking-tight">Savings Sprint</h1>
          <p className="text-lg text-muted-foreground font-medium">
            Unlock your wealth potential with our interactive savings dashboard.
          </p>
        </div>

        <Card className="bg-white rounded-2xl shadow-xl border border-tisco-blue/5 overflow-hidden">
          <CardContent className="p-8 space-y-6">
            <div className="flex justify-center">
              <div className="bg-tisco-blue/10 p-4 rounded-full">
                <TrendingUp className="w-12 h-12 text-tisco-blue" />
              </div>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-xs font-bold uppercase tracking-wider text-tisco-blue/70">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    className="pl-10 h-11 border-tisco-blue/10 focus-visible:ring-tisco-blue"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-tisco-blue/70">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    className="pl-10 h-11 border-tisco-blue/10 focus-visible:ring-tisco-blue"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs font-bold text-tisco-red bg-tisco-red/5 p-2 rounded-lg text-center">
                  {error}
                </p>
              )}

              <Button type="submit" className="w-full h-12 text-lg font-bold bg-tisco-blue hover:bg-tisco-blue/90 text-white rounded-xl transition-all mt-2">
                Sign In
              </Button>
            </form>

            <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-start gap-3 text-left">
              <div className="bg-amber-100 p-1.5 rounded-lg shrink-0">
                <Info className="w-4 h-4 text-amber-700" />
              </div>
              <div>
                <p className="text-xs font-bold text-amber-800 uppercase tracking-tight">Demo Access</p>
                <p className="text-[11px] text-amber-700 font-medium leading-relaxed mt-0.5">
                  Username: <span className="font-bold underline">admin</span> / Password: <span className="font-bold underline">admin123</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest opacity-60 pt-4">
          Secure Wealth Management
        </p>
      </div>
    </div>
  )
}

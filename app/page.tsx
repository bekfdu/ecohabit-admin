"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Users, TrendingUp, Leaf, Award, Calendar, Activity, Target, Zap, Sparkles } from "lucide-react"
import { Bar, BarChart, XAxis, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const dailyData = [
  { kun: "Du", bajarilgan: 45, rejali: 60 },
  { kun: "Se", bajarilgan: 52, rejali: 60 },
  { kun: "Ch", bajarilgan: 38, rejali: 60 },
  { kun: "Pa", bajarilgan: 61, rejali: 60 },
  { kun: "Ju", bajarilgan: 55, rejali: 60 },
  { kun: "Sh", bajarilgan: 67, rejali: 60 },
  { kun: "Ya", bajarilgan: 43, rejali: 60 },
]

const topEmployees = [
  { ism: "Aziza Karimova", ball: 2450, daraja: "Eko Ustoz", ketmaKet: 15 },
  { ism: "Bobur Toshmatov", ball: 2380, daraja: "Yashil Jangchi", ketmaKet: 12 },
  { ism: "Dilnoza Rahimova", ball: 2290, daraja: "Yashil Jangchi", ketmaKet: 18 },
  { ism: "Eldor Nazarov", ball: 2150, daraja: "Eko Himoyachi", ketmaKet: 9 },
  { ism: "Feruza Abdullayeva", ball: 2080, daraja: "Eko Himoyachi", ketmaKet: 14 },
]

export default function Dashboard() {
  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pt-6 bg-gradient-to-br from-green-50/50 via-blue-50/30 to-purple-50/50 min-h-screen">
      {/* Header with gradient background */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 p-8 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-2">Boshqaruv Paneli</h2>
            <p className="text-green-100 text-lg">EcoHabit ekologik faollik monitoringi</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <Sparkles className="h-8 w-8" />
            </div>
            <Button
              variant="secondary"
              size="sm"
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
            >
              <Calendar className="mr-2 h-4 w-4" />
              Bugun
            </Button>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-500 to-blue-600 text-white group hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent"></div>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-blue-100">Jami Xodimlar</CardTitle>
            <div className="p-2 bg-white/20 rounded-lg">
              <Users className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold mb-1">156</div>
            <p className="text-xs text-blue-100 flex items-center">
              <TrendingUp className="mr-1 h-3 w-3" />
              <span className="text-green-200">+12</span> o'tgan oydan
            </p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-500 to-green-600 text-white group hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-transparent"></div>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-green-100">Faol Foydalanuvchilar</CardTitle>
            <div className="p-2 bg-white/20 rounded-lg">
              <Activity className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold mb-1">142</div>
            <p className="text-xs text-green-100">
              <span className="text-green-200 font-semibold">91%</span> faollik darajasi
            </p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-500 to-purple-600 text-white group hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-transparent"></div>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-purple-100">Bajarilgan Topshiriqlar</CardTitle>
            <div className="p-2 bg-white/20 rounded-lg">
              <Target className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold mb-1">2,847</div>
            <p className="text-xs text-purple-100 flex items-center">
              <TrendingUp className="mr-1 h-3 w-3" />
              <span className="text-green-200">+18%</span> o'tgan haftadan
            </p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white group hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-transparent"></div>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-emerald-100">CO₂ Kamayishi</CardTitle>
            <div className="p-2 bg-white/20 rounded-lg">
              <Leaf className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold mb-1">1.2t</div>
            <p className="text-xs text-emerald-100">Bu oyda tejaldi</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Enhanced Chart Card */}
        <Card className="col-span-4 border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-t-lg">
            <CardTitle className="text-xl font-bold text-slate-800">Haftalik Faollik</CardTitle>
            <CardDescription className="text-slate-600">
              Xodimlarning kunlik topshiriq bajarish statistikasi
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2 pt-6">
            <ChartContainer
              config={{
                bajarilgan: {
                  label: "Bajarilgan",
                  color: "hsl(var(--chart-1))",
                },
                rejali: {
                  label: "Rejalashtirilgan",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <BarChart data={dailyData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="kun" tickLine={false} tickMargin={10} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="bajarilgan" fill="var(--color-bajarilgan)" radius={6} />
                <Bar dataKey="rejali" fill="var(--color-rejali)" radius={6} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Enhanced Top Employees Card */}
        <Card className="col-span-3 border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-t-lg">
            <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-600" />
              Eng Faol Xodimlar
            </CardTitle>
            <CardDescription className="text-slate-600">Ballar bo'yicha top-5 xodim</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {topEmployees.map((employee, index) => (
                <div
                  key={employee.ism}
                  className="flex items-center p-3 rounded-xl bg-gradient-to-r from-slate-50 to-slate-100 hover:from-slate-100 hover:to-slate-200 transition-all duration-200 group"
                >
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm mr-4 ${
                      index === 0
                        ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white"
                        : index === 1
                          ? "bg-gradient-to-r from-gray-400 to-gray-500 text-white"
                          : index === 2
                            ? "bg-gradient-to-r from-orange-400 to-orange-500 text-white"
                            : "bg-gradient-to-r from-blue-400 to-blue-500 text-white"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div className="space-y-1 flex-1">
                    <p className="font-semibold text-slate-800 group-hover:text-slate-900">{employee.ism}</p>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="secondary"
                        className="text-xs bg-gradient-to-r from-green-100 to-green-200 text-green-800 border-green-300"
                      >
                        {employee.daraja}
                      </Badge>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Zap className="h-3 w-3" />
                        {employee.ketmaKet} kun ketma-ket
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {employee.ball.toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-500">XP</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Additional Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-100 to-orange-200 hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Havo Sifati (AQI)</CardTitle>
            <div className="p-2 bg-orange-200 rounded-lg">
              <Zap className="h-4 w-4 text-orange-700" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-700 mb-2">78</div>
            <p className="text-xs text-orange-600 mb-3">O'rtacha - ehtiyot choralarini ko'ring</p>
            <Progress value={78} className="h-2 bg-orange-200" />
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-100 to-green-200 hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Chiqindilar Tejaldi</CardTitle>
            <div className="p-2 bg-green-200 rounded-lg">
              <TrendingUp className="h-4 w-4 text-green-700" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700 mb-1">847kg</div>
            <p className="text-xs text-green-600">Bu oyda qayta ishlashdan saqlanildi</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-100 to-purple-200 hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Mukofotlar Berildi</CardTitle>
            <div className="p-2 bg-purple-200 rounded-lg">
              <Award className="h-4 w-4 text-purple-700" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-700 mb-1">234</div>
            <p className="text-xs text-purple-600">Bu oyda berilgan mukofotlar soni</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

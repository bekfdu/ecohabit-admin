"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, Award, Target, TrendingUp, Leaf, Droplets, Zap, Recycle } from "lucide-react"
import Link from "next/link"
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Mock data for individual employee
const employee = {
  id: 1,
  ism: "Aziza Karimova",
  email: "aziza.karimova@company.uz",
  daraja: "Eko Ustoz",
  ball: 2450,
  ketmaKet: 15,
  faollik: 95,
  oxirgiKirish: "2 soat oldin",
  avatar: "/placeholder.svg?height=80&width=80",
  qoshilganSana: "2024-01-15",
  jami: {
    topshiriqlar: 156,
    co2Kamayishi: 45.2,
    suvTejaldi: 1250,
    energiyaTejaldi: 89.5,
    chiqindiKamayishi: 23.8,
  },
}

const weeklyProgress = [
  { kun: "Du", topshiriqlar: 8, ball: 120 },
  { kun: "Se", topshiriqlar: 6, ball: 90 },
  { kun: "Ch", topshiriqlar: 9, ball: 135 },
  { kun: "Pa", topshiriqlar: 7, ball: 105 },
  { kun: "Ju", topshiriqlar: 8, ball: 120 },
  { kun: "Sh", topshiriqlar: 5, ball: 75 },
  { kun: "Ya", topshiriqlar: 4, ball: 60 },
]

const monthlyTrend = [
  { oy: "Yan", ball: 1890 },
  { oy: "Fev", ball: 2120 },
  { oy: "Mar", ball: 2280 },
  { oy: "Apr", ball: 2450 },
]

const recentTasks = [
  { nomi: "Plastik idishdan voz kechish", sana: "Bugun", ball: 15, holat: "Bajarildi" },
  { nomi: "Jamoat transportidan foydalanish", sana: "Kecha", ball: 20, holat: "Bajarildi" },
  { nomi: "Energiya tejash", sana: "2 kun oldin", ball: 10, holat: "Bajarildi" },
  { nomi: "Qayta ishlash", sana: "3 kun oldin", ball: 12, holat: "Bajarildi" },
  { nomi: "Suv tejash", sana: "4 kun oldin", ball: 8, holat: "Bajarildi" },
]

export default function EmployeeDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center space-x-4">
          <Link href="/employees">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Orqaga
            </Button>
          </Link>
          <h2 className="text-3xl font-bold tracking-tight">Xodim Profili</h2>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Award className="mr-2 h-4 w-4" />
            Mukofot Berish
          </Button>
        </div>
      </div>

      {/* Employee Info Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-6">
            <Avatar className="h-20 w-20">
              <AvatarImage src={employee.avatar || "/placeholder.svg"} alt={employee.ism} />
              <AvatarFallback className="text-lg">
                {employee.ism
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-2xl font-bold">{employee.ism}</h3>
              <p className="text-muted-foreground">{employee.email}</p>
              <div className="flex items-center space-x-4 mt-2">
                <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-200">
                  {employee.daraja}
                </Badge>
                <span className="text-sm text-muted-foreground">{employee.qoshilganSana} dan beri</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">{employee.ball.toLocaleString()}</div>
              <p className="text-sm text-muted-foreground">XP Ballari</p>
              <div className="flex items-center justify-end space-x-2 mt-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">{employee.ketmaKet} kun ketma-ket</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Topshiriqlar</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employee.jami.topshiriqlar}</div>
            <p className="text-xs text-muted-foreground">Jami bajarildi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Kamayishi</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employee.jami.co2Kamayishi}kg</div>
            <p className="text-xs text-muted-foreground">Tejaldi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suv Tejaldi</CardTitle>
            <Droplets className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employee.jami.suvTejaldi}L</div>
            <p className="text-xs text-muted-foreground">Jami</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energiya</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employee.jami.energiyaTejaldi}kWh</div>
            <p className="text-xs text-muted-foreground">Tejaldi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Chiqindi</CardTitle>
            <Recycle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employee.jami.chiqindiKamayishi}kg</div>
            <p className="text-xs text-muted-foreground">Kamaytirildi</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <Tabs defaultValue="haftalik" className="space-y-4">
        <TabsList>
          <TabsTrigger value="haftalik">Haftalik</TabsTrigger>
          <TabsTrigger value="oylik">Oylik</TabsTrigger>
          <TabsTrigger value="topshiriqlar">Topshiriqlar</TabsTrigger>
        </TabsList>

        <TabsContent value="haftalik" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Haftalik Faollik</CardTitle>
                <CardDescription>So'nggi 7 kunlik topshiriqlar</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    topshiriqlar: {
                      label: "Topshiriqlar",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[200px]"
                >
                  <BarChart data={weeklyProgress}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="kun" tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="topshiriqlar" fill="var(--color-topshiriqlar)" radius={4} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Haftalik Balllar</CardTitle>
                <CardDescription>Kunlik ball yig'ish dinamikasi</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    ball: {
                      label: "Balllar",
                      color: "hsl(var(--chart-2))",
                    },
                  }}
                  className="h-[200px]"
                >
                  <BarChart data={weeklyProgress}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="kun" tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="ball" fill="var(--color-ball)" radius={4} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="oylik" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Oylik Progress</CardTitle>
              <CardDescription>So'nggi 4 oylik ball yig'ish trendi</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  ball: {
                    label: "Balllar",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[300px]"
              >
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="oy" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="ball"
                    stroke="var(--color-ball)"
                    strokeWidth={3}
                    dot={{ fill: "var(--color-ball)", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="topshiriqlar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>So'nggi Topshiriqlar</CardTitle>
              <CardDescription>Oxirgi bajarilgan topshiriqlar ro'yxati</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTasks.map((task, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">{task.nomi}</p>
                        <p className="text-sm text-muted-foreground">{task.sana}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="bg-green-100 text-green-800">
                        {task.holat}
                      </Badge>
                      <span className="font-medium">+{task.ball} XP</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

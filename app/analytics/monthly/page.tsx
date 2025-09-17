"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Target, Calendar, Download, Trophy, Leaf, Droplets, Zap } from "lucide-react"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const monthlyStats = {
  jamiTopshiriqlar: 5247,
  faolXodimlar: 148,
  ortachaFaollik: 89,
  co2Kamayishi: 687.5,
  suvTejaldi: 12450,
  energiyaTejaldi: 890.3,
  chiqindiKamayishi: 234.7,
  oldingiOy: {
    jamiTopshiriqlar: 4789,
    faolXodimlar: 142,
    ortachaFaollik: 85,
    co2Kamayishi: 623.2,
  },
}

const weeklyProgress = [
  { hafta: "1-hafta", topshiriqlar: 1247, xodimlar: 142, co2: 156.8 },
  { hafta: "2-hafta", topshiriqlar: 1389, xodimlar: 145, co2: 178.3 },
  { hafta: "3-hafta", topshiriqlar: 1298, xodimlar: 148, co2: 167.9 },
  { hafta: "4-hafta", topshiriqlar: 1313, xodimlar: 146, co2: 184.5 },
]

const departmentStats = [
  { bolim: "IT", xodimlar: 45, topshiriqlar: 1247, faollik: 92, rang: "#8884d8" },
  { bolim: "Marketing", xodimlar: 32, topshiriqlar: 987, faollik: 88, rang: "#82ca9d" },
  { bolim: "HR", xodimlar: 28, topshiriqlar: 834, faollik: 85, rang: "#ffc658" },
  { bolim: "Moliya", xodimlar: 25, topshiriqlar: 756, faollik: 87, rang: "#ff7300" },
  { bolim: "Boshqalar", xodimlar: 26, topshiriqlar: 623, faollik: 79, rang: "#8dd1e1" },
]

const topAchievers = [
  { ism: "Aziza Karimova", daraja: "Eko Ustoz", ball: 8450, topshiriqlar: 89, co2: 45.2, mukofotlar: 12 },
  { ism: "Bobur Toshmatov", daraja: "Yashil Jangchi", ball: 7890, topshiriqlar: 82, co2: 41.8, mukofotlar: 10 },
  { ism: "Dilnoza Rahimova", daraja: "Yashil Jangchi", ball: 7650, topshiriqlar: 78, co2: 39.7, mukofotlar: 9 },
  { ism: "Eldor Nazarov", daraja: "Eko Himoyachi", ball: 7234, topshiriqlar: 75, co2: 38.1, mukofotlar: 8 },
  { ism: "Feruza Abdullayeva", daraja: "Eko Himoyachi", ball: 6980, topshiriqlar: 72, co2: 36.5, mukofotlar: 7 },
]

const taskCategories = [
  { kategoriya: "Plastikdan voz kechish", soni: 1234, foiz: 23.5, rang: "#8884d8" },
  { kategoriya: "Jamoat transporti", soni: 1089, foiz: 20.8, rang: "#82ca9d" },
  { kategoriya: "Energiya tejash", soni: 987, foiz: 18.8, rang: "#ffc658" },
  { kategoriya: "Suv tejash", soni: 756, foiz: 14.4, rang: "#ff7300" },
  { kategoriya: "Qayta ishlash", soni: 623, foiz: 11.9, rang: "#00ff88" },
  { kategoriya: "Boshqalar", soni: 558, foiz: 10.6, rang: "#8dd1e1" },
]

const calculatePercentageChange = (current: number, previous: number) => {
  return (((current - previous) / previous) * 100).toFixed(1)
}

const getDarajaBadgeColor = (daraja: string) => {
  switch (daraja) {
    case "Eko Ustoz":
      return "bg-purple-100 text-purple-800 border-purple-200"
    case "Yashil Jangchi":
      return "bg-green-100 text-green-800 border-green-200"
    case "Eko Himoyachi":
      return "bg-blue-100 text-blue-800 border-blue-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export default function MonthlyAnalyticsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Oylik Daşbord</h2>
        <div className="flex items-center space-x-2">
          <Select defaultValue="current-month">
            <SelectTrigger className="w-[200px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current-month">Joriy oy</SelectItem>
              <SelectItem value="last-month">O'tgan oy</SelectItem>
              <SelectItem value="2-months-ago">2 oy oldin</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Oylik Hisobot
          </Button>
        </div>
      </div>

      {/* Asosiy Ko'rsatkichlar */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami Topshiriqlar</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.jamiTopshiriqlar.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
              <span className="text-green-600">
                +{calculatePercentageChange(monthlyStats.jamiTopshiriqlar, monthlyStats.oldingiOy.jamiTopshiriqlar)}%
              </span>{" "}
              o'tgan oydan
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Kamayishi</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.co2Kamayishi}kg</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
              <span className="text-green-600">
                +{calculatePercentageChange(monthlyStats.co2Kamayishi, monthlyStats.oldingiOy.co2Kamayishi)}%
              </span>{" "}
              o'tgan oydan
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suv Tejaldi</CardTitle>
            <Droplets className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.suvTejaldi.toLocaleString()}L</div>
            <p className="text-xs text-muted-foreground">Bu oyda tejaldi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energiya Tejaldi</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.energiyaTejaldi}kWh</div>
            <p className="text-xs text-muted-foreground">Bu oyda tejaldi</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Haftalik Progress */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Haftalik Progress</CardTitle>
            <CardDescription>Oy davomida haftalik faollik dinamikasi</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                topshiriqlar: {
                  label: "Topshiriqlar",
                  color: "hsl(var(--chart-1))",
                },
                co2: {
                  label: "CO₂ Kamayishi",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <BarChart data={weeklyProgress}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="hafta" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="topshiriqlar" fill="var(--color-topshiriqlar)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Bo'limlar bo'yicha Statistika */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Bo'limlar bo'yicha</CardTitle>
            <CardDescription>Har bir bo'limning faollik ko'rsatkichlari</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departmentStats.map((dept, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{dept.bolim}</div>
                    <div className="text-sm text-muted-foreground">{dept.faollik}%</div>
                  </div>
                  <Progress value={dept.faollik} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{dept.xodimlar} xodim</span>
                    <span>{dept.topshiriqlar} topshiriq</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Eng Faol Xodimlar va Topshiriq Kategoriyalari */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-600" />
              Oyning Eng Faol Xodimlari
            </CardTitle>
            <CardDescription>Eng yuqori natija ko'rsatgan xodimlar</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topAchievers.map((xodim, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{xodim.ism}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={getDarajaBadgeColor(xodim.daraja)}>
                          {xodim.daraja}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{xodim.mukofotlar} mukofot</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{xodim.ball.toLocaleString()} XP</div>
                    <div className="text-xs text-muted-foreground">{xodim.topshiriqlar} topshiriq</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Topshiriq Kategoriyalari</CardTitle>
            <CardDescription>Eng ko'p bajarilgan topshiriq turlari</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {taskCategories.map((kategoriya, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{kategoriya.kategoriya}</div>
                    <div className="text-sm font-medium">{kategoriya.soni}</div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <Progress value={kategoriya.foiz} className="flex-1 mr-2" />
                    <span>{kategoriya.foiz}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Qo'shimcha Statistika */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Chiqindi Kamayishi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.chiqindiKamayishi}kg</div>
            <p className="text-xs text-muted-foreground">Qayta ishlashdan saqlanildi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">O'rtacha Faollik</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.ortachaFaollik}%</div>
            <Progress value={monthlyStats.ortachaFaollik} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Faol Xodimlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.faolXodimlar}</div>
            <p className="text-xs text-muted-foreground">Jami 156 xodimdan</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

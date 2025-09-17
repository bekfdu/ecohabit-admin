"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, Users, Target, Award, Calendar, Download } from "lucide-react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const weeklyStats = {
  jamiTopshiriqlar: 1247,
  faolXodimlar: 142,
  ortachaFaollik: 87,
  co2Kamayishi: 156.8,
  oldingiHafta: {
    jamiTopshiriqlar: 1089,
    faolXodimlar: 138,
    ortachaFaollik: 82,
    co2Kamayishi: 142.3,
  },
}

const dailyActivity = [
  { kun: "Dushanba", topshiriqlar: 189, xodimlar: 142, faollik: 89 },
  { kun: "Seshanba", topshiriqlar: 195, xodimlar: 145, faollik: 91 },
  { kun: "Chorshanba", topshiriqlar: 167, xodimlar: 138, faollik: 85 },
  { kun: "Payshanba", topshiriqlar: 203, xodimlar: 149, faollik: 93 },
  { kun: "Juma", topshiriqlar: 178, xodimlar: 141, faollik: 88 },
  { kun: "Shanba", topshiriqlar: 156, xodimlar: 128, faollik: 82 },
  { kun: "Yakshanba", topshiriqlar: 159, xodimlar: 131, faollik: 84 },
]

const taskTypes = [
  { tur: "Plastikdan voz kechish", soni: 234, rang: "#8884d8" },
  { tur: "Jamoat transporti", soni: 198, rang: "#82ca9d" },
  { tur: "Energiya tejash", soni: 167, rang: "#ffc658" },
  { tur: "Suv tejash", soni: 145, rang: "#ff7300" },
  { tur: "Qayta ishlash", soni: 123, rang: "#00ff88" },
  { tur: "Boshqalar", soni: 380, rang: "#8dd1e1" },
]

// TOP-5 eng faol xodimlar (hozircha faqat demo ma'lumot)
const topPerformers = [
  { ism: "Aziza Karimova", topshiriqlar: 28, ball: 420, osish: 12 },
  { ism: "Bobur Toshmatov", topshiriqlar: 26, ball: 390, osish: 8 },
  { ism: "Dilnoza Rahimova", topshiriqlar: 25, ball: 375, osish: 15 },
  { ism: "Eldor Nazarov", topshiriqlar: 23, ball: 345, osish: 5 },
  { ism: "Feruza Abdullayeva", topshiriqlar: 22, ball: 330, osish: 10 },
]

const calculatePercentageChange = (current: number, previous: number) => {
  return (((current - previous) / previous) * 100).toFixed(1)
}

export default function WeeklyAnalyticsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Haftalik Daşbord</h2>
        <div className="flex items-center space-x-2">
          <Select defaultValue="current-week">
            <SelectTrigger className="w-[200px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current-week">Joriy hafta</SelectItem>
              <SelectItem value="last-week">O'tgan hafta</SelectItem>
              <SelectItem value="2-weeks-ago">2 hafta oldin</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Hisobot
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
            <div className="text-2xl font-bold">{weeklyStats.jamiTopshiriqlar.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
              <span className="text-green-600">
                +{calculatePercentageChange(weeklyStats.jamiTopshiriqlar, weeklyStats.oldingiHafta.jamiTopshiriqlar)}%
              </span>{" "}
              o'tgan haftadan
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faol Xodimlar</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weeklyStats.faolXodimlar}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
              <span className="text-green-600">
                +{calculatePercentageChange(weeklyStats.faolXodimlar, weeklyStats.oldingiHafta.faolXodimlar)}%
              </span>{" "}
              o'tgan haftadan
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">O'rtacha Faollik</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weeklyStats.ortachaFaollik}%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
              <span className="text-green-600">
                +{calculatePercentageChange(weeklyStats.ortachaFaollik, weeklyStats.oldingiHafta.ortachaFaollik)}%
              </span>{" "}
              o'tgan haftadan
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Kamayishi</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weeklyStats.co2Kamayishi}kg</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
              <span className="text-green-600">
                +{calculatePercentageChange(weeklyStats.co2Kamayishi, weeklyStats.oldingiHafta.co2Kamayishi)}%
              </span>{" "}
              o'tgan haftadan
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Kunlik Faollik */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Kunlik Faollik Trendi</CardTitle>
            <CardDescription>Hafta davomida topshiriqlar bajarish dinamikasi</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="topshiriqlar" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="topshiriqlar">Topshiriqlar</TabsTrigger>
                <TabsTrigger value="xodimlar">Xodimlar</TabsTrigger>
                <TabsTrigger value="faollik">Faollik %</TabsTrigger>
              </TabsList>

              <TabsContent value="topshiriqlar">
                <ChartContainer
                  config={{
                    topshiriqlar: {
                      label: "Topshiriqlar",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[250px]"
                >
                  <LineChart data={dailyActivity}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="kun" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="topshiriqlar"
                      stroke="var(--color-topshiriqlar)"
                      strokeWidth={3}
                      dot={{ fill: "var(--color-topshiriqlar)", strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ChartContainer>
              </TabsContent>

              <TabsContent value="xodimlar">
                <ChartContainer
                  config={{
                    xodimlar: {
                      label: "Xodimlar",
                      color: "hsl(var(--chart-2))",
                    },
                  }}
                  className="h-[250px]"
                >
                  <LineChart data={dailyActivity}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="kun" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="xodimlar"
                      stroke="var(--color-xodimlar)"
                      strokeWidth={3}
                      dot={{ fill: "var(--color-xodimlar)", strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ChartContainer>
              </TabsContent>

              <TabsContent value="faollik">
                <ChartContainer
                  config={{
                    faollik: {
                      label: "Faollik %",
                      color: "hsl(var(--chart-3))",
                    },
                  }}
                  className="h-[250px]"
                >
                  <LineChart data={dailyActivity}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="kun" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="faollik"
                      stroke="var(--color-faollik)"
                      strokeWidth={3}
                      dot={{ fill: "var(--color-faollik)", strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ChartContainer>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Topshiriq Turlari */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Topshiriq Turlari</CardTitle>
            <CardDescription>Eng ko'p bajarilgan topshiriq turlari</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {taskTypes.map((task, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div></div>
                  </div>
                  <div>{task.soni}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Performers */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Eng Faol Xodimlar</CardTitle>
            <CardDescription>Haftaning eng yaxshi natija ko'rsatgan xodimlari</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topPerformers.map((xodim, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div>{xodim.ism}</div>
                </div>
                <div>{xodim.topshiriqlar}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

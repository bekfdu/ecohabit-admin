"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Users, Target, Award, Calendar, Download, Leaf, Droplets, Zap, Crown } from "lucide-react"
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid, Area, AreaChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const yearlyStats = {
  jamiTopshiriqlar: 58247,
  faolXodimlar: 152,
  ortachaFaollik: 91,
  co2Kamayishi: 7234.5,
  suvTejaldi: 145670,
  energiyaTejaldi: 9876.3,
  chiqindiKamayishi: 2847.2,
  mukofotlarSoni: 1247,
  oldingiYil: {
    jamiTopshiriqlar: 45123,
    co2Kamayishi: 5678.9,
    faolXodimlar: 134,
  },
}

const monthlyTrend = [
  { oy: "Yan", topshiriqlar: 4234, co2: 567.8, xodimlar: 142, faollik: 85 },
  { oy: "Fev", topshiriqlar: 4567, co2: 612.3, xodimlar: 145, faollik: 87 },
  { oy: "Mar", topshiriqlar: 4890, co2: 656.7, xodimlar: 148, faollik: 89 },
  { oy: "Apr", topshiriqlar: 5123, co2: 689.4, xodimlar: 150, faollik: 91 },
  { oy: "May", topshiriqlar: 5247, co2: 723.1, xodimlar: 152, faollik: 92 },
  { oy: "Iyun", topshiriqlar: 5089, co2: 698.5, xodimlar: 151, faollik: 90 },
  { oy: "Iyul", topshiriqlar: 4967, co2: 678.9, xodimlar: 149, faollik: 88 },
  { oy: "Avg", topshiriqlar: 4756, co2: 645.2, xodimlar: 147, faollik: 86 },
  { oy: "Sen", topshiriqlar: 4834, co2: 667.8, xodimlar: 148, faollik: 87 },
  { oy: "Okt", topshiriqlar: 5012, co2: 689.3, xodimlar: 150, faollik: 89 },
  { oy: "Noy", topshiriqlar: 5156, co2: 712.4, xodimlar: 151, faollik: 91 },
  { oy: "Dek", topshiriqlar: 5372, co2: 734.1, xodimlar: 152, faollik: 93 },
]

const yearlyTopPerformers = [
  {
    ism: "Aziza Karimova",
    daraja: "Eko Ustoz",
    ball: 89450,
    topshiriqlar: 1089,
    co2: 456.7,
    mukofotlar: 45,
    ketmaKet: 287,
  },
  {
    ism: "Bobur Toshmatov",
    daraja: "Yashil Jangchi",
    ball: 78900,
    topshiriqlar: 982,
    co2: 423.8,
    mukofotlar: 38,
    ketmaKet: 245,
  },
  {
    ism: "Dilnoza Rahimova",
    daraja: "Yashil Jangchi",
    ball: 76540,
    topshiriqlar: 945,
    co2: 398.7,
    mukofotlar: 36,
    ketmaKet: 298,
  },
  {
    ism: "Eldor Nazarov",
    daraja: "Eko Himoyachi",
    ball: 72340,
    topshiriqlar: 897,
    co2: 378.1,
    mukofotlar: 32,
    ketmaKet: 189,
  },
  {
    ism: "Feruza Abdullayeva",
    daraja: "Eko Himoyachi",
    ball: 69800,
    topshiriqlar: 856,
    co2: 365.4,
    mukofotlar: 29,
    ketmaKet: 234,
  },
]

const levelDistribution = [
  { daraja: "Eko Ustoz", soni: 12, foiz: 7.9, rang: "#8b5cf6" },
  { daraja: "Yashil Jangchi", soni: 34, foiz: 22.4, rang: "#10b981" },
  { daraja: "Eko Himoyachi", soni: 56, foiz: 36.8, rang: "#3b82f6" },
  { daraja: "Yashil Boshlovchi", soni: 50, foiz: 32.9, rang: "#f59e0b" },
]

const impactMetrics = [
  {
    metrika: "CO₂ Kamayishi",
    qiymat: "7.23 tonna",
    taqqoslash: "+27.4% o'tgan yildan",
    icon: Leaf,
    rang: "text-green-600",
  },
  {
    metrika: "Suv Tejaldi",
    qiymat: "145,670 L",
    taqqoslash: "+18.9% o'tgan yildan",
    icon: Droplets,
    rang: "text-blue-600",
  },
  {
    metrika: "Energiya Tejaldi",
    qiymat: "9,876 kWh",
    taqqoslash: "+22.1% o'tgan yildan",
    icon: Zap,
    rang: "text-yellow-600",
  },
  {
    metrika: "Chiqindi Kamayishi",
    qiymat: "2.85 tonna",
    taqqoslash: "+31.2% o'tgan yildan",
    icon: Target,
    rang: "text-purple-600",
  },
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
    case "Yashil Boshlovchi":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export default function YearlyAnalyticsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Yillik Daşbord</h2>
        <div className="flex items-center space-x-2">
          <Select defaultValue="2024">
            <SelectTrigger className="w-[150px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024 yil</SelectItem>
              <SelectItem value="2023">2023 yil</SelectItem>
              <SelectItem value="2022">2022 yil</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Yillik Hisobot
          </Button>
        </div>
      </div>

      {/* Asosiy Yillik Ko'rsatkichlar */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami Topshiriqlar</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{yearlyStats.jamiTopshiriqlar.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
              <span className="text-green-600">
                +{calculatePercentageChange(yearlyStats.jamiTopshiriqlar, yearlyStats.oldingiYil.jamiTopshiriqlar)}%
              </span>{" "}
              o'tgan yildan
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Umumiy CO₂ Kamayishi</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{yearlyStats.co2Kamayishi.toLocaleString()}kg</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
              <span className="text-green-600">
                +{calculatePercentageChange(yearlyStats.co2Kamayishi, yearlyStats.oldingiYil.co2Kamayishi)}%
              </span>{" "}
              o'tgan yildan
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faol Xodimlar</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{yearlyStats.faolXodimlar}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
              <span className="text-green-600">
                +{calculatePercentageChange(yearlyStats.faolXodimlar, yearlyStats.oldingiYil.faolXodimlar)}%
              </span>{" "}
              o'tgan yildan
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Berilgan Mukofotlar</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{yearlyStats.mukofotlarSoni.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Jami berilgan mukofotlar</p>
          </CardContent>
        </Card>
      </div>

      {/* Oylik Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Yillik Faollik Trendi</CardTitle>
          <CardDescription>12 oy davomida topshiriqlar va CO₂ kamayishi dinamikasi</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="topshiriqlar" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="topshiriqlar">Topshiriqlar</TabsTrigger>
              <TabsTrigger value="co2">CO₂ Kamayishi</TabsTrigger>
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
                className="h-[350px]"
              >
                <AreaChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="oy" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="topshiriqlar"
                    stroke="var(--color-topshiriqlar)"
                    fill="var(--color-topshiriqlar)"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </TabsContent>

            <TabsContent value="co2">
              <ChartContainer
                config={{
                  co2: {
                    label: "CO₂ Kamayishi",
                    color: "hsl(var(--chart-2))",
                  },
                }}
                className="h-[350px]"
              >
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="oy" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="co2"
                    stroke="var(--color-co2)"
                    strokeWidth={3}
                    dot={{ fill: "var(--color-co2)", strokeWidth: 2, r: 4 }}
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
                className="h-[350px]"
              >
                <BarChart data={monthlyTrend}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="oy" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="faollik" fill="var(--color-faollik)" radius={4} />
                </BarChart>
              </ChartContainer>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Yilning Eng Faol Xodimlari */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-yellow-600" />
              Yilning Eng Faol Xodimlari
            </CardTitle>
            <CardDescription>2024 yilning eng yuqori natija ko'rsatgan xodimlari</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {yearlyTopPerformers.map((xodim, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg bg-gradient-to-r from-background to-muted/20"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm ${
                        index === 0
                          ? "bg-yellow-100 text-yellow-800"
                          : index === 1
                            ? "bg-gray-100 text-gray-800"
                            : index === 2
                              ? "bg-orange-100 text-orange-800"
                              : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold">{xodim.ism}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className={getDarajaBadgeColor(xodim.daraja)}>
                          {xodim.daraja}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{xodim.ketmaKet} kun ketma-ket</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg">{xodim.ball.toLocaleString()} XP</div>
                    <div className="text-xs text-muted-foreground">{xodim.topshiriqlar} topshiriq</div>
                    <div className="text-xs text-green-600">{xodim.co2}kg CO₂</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Daraja Taqsimoti */}
        <Card>
          <CardHeader>
            <CardTitle>Xodimlar Daraja Taqsimoti</CardTitle>
            <CardDescription>Xodimlarning daraja bo'yicha taqsimlanishi</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {levelDistribution.map((daraja, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: daraja.rang }}></div>
                      <span className="font-medium">{daraja.daraja}</span>
                    </div>
                    <div className="text-sm font-medium">{daraja.soni} xodim</div>
                  </div>
                  <Progress value={daraja.foiz} className="h-2" />
                  <div className="text-xs text-muted-foreground text-right">{daraja.foiz}%</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ekologik Ta'sir Metrikalari */}
      <Card>
        <CardHeader>
          <CardTitle>Yillik Ekologik Ta'sir</CardTitle>
          <CardDescription>2024 yilda erishilgan umumiy ekologik natijalar</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {impactMetrics.map((metrika, index) => {
              const IconComponent = metrika.icon
              return (
                <div key={index} className="flex items-center space-x-3 p-4 border rounded-lg">
                  <div className={`p-2 rounded-lg bg-muted ${metrika.rang}`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{metrika.metrika}</p>
                    <p className="text-xl font-bold">{metrika.qiymat}</p>
                    <p className="text-xs text-green-600">{metrika.taqqoslash}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

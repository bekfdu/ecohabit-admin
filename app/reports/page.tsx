"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { FileText, Download, CalendarIcon, BarChart3, Printer, Clock } from "lucide-react"
import { format } from "date-fns"
import { uz } from "date-fns/locale"

const reportTemplates = [
  {
    id: 1,
    nomi: "Haftalik Faollik Hisoboti",
    tavsif: "Xodimlarning haftalik topshiriq bajarish statistikasi",
    turi: "haftalik",
    oxirgiYaratilgan: "2024-01-15",
    hajmi: "2.3 MB",
    format: "PDF",
  },
  {
    id: 2,
    nomi: "Oylik Ekologik Ta'sir",
    tavsif: "CO₂ kamayishi, suv va energiya tejash hisoboti",
    turi: "oylik",
    oxirgiYaratilgan: "2024-01-01",
    hajmi: "4.1 MB",
    format: "Excel",
  },
  {
    id: 3,
    nomi: "Xodim Shaxsiy Hisoboti",
    tavsif: "Alohida xodimning faoliyat tarixi va yutuqlari",
    turi: "shaxsiy",
    oxirgiYaratilgan: "2024-01-10",
    hajmi: "1.8 MB",
    format: "PDF",
  },
  {
    id: 4,
    nomi: "Yillik Umumiy Hisobot",
    tavsif: "Yillik umumiy statistika va trendlar tahlili",
    turi: "yillik",
    oxirgiYaratilgan: "2023-12-31",
    hajmi: "8.7 MB",
    format: "PDF",
  },
  {
    id: 5,
    nomi: "Bo'limlar bo'yicha Taqqoslash",
    tavsif: "Turli bo'limlarning faollik ko'rsatkichlari taqqoslashi",
    turi: "taqqoslash",
    oxirgiYaratilgan: "2024-01-12",
    hajmi: "3.2 MB",
    format: "Excel",
  },
]

const recentReports = [
  {
    id: 1,
    nomi: "Yanvar oyi hisoboti",
    yaratilgan: "2024-01-31",
    hajmi: "3.4 MB",
    format: "PDF",
    holat: "tayyor",
  },
  {
    id: 2,
    nomi: "IT bo'limi haftalik",
    yaratilgan: "2024-01-28",
    hajmi: "1.2 MB",
    format: "Excel",
    holat: "tayyor",
  },
  {
    id: 3,
    nomi: "Aziza Karimova shaxsiy",
    yaratilgan: "2024-01-25",
    hajmi: "890 KB",
    format: "PDF",
    holat: "jarayonda",
  },
]

export default function ReportsPage() {
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [reportConfig, setReportConfig] = useState({
    vaqtOralig: "hafta",
    boshlanishSana: new Date(),
    tugashSana: new Date(),
    format: "pdf",
    qoshimchaMalumotlar: [] as string[],
    emailYuborish: false,
    avtomatikYaratish: false,
  })

  const handleCreateReport = () => {
    console.log("Hisobot yaratilmoqda:", { selectedTemplate, reportConfig })
    // Bu yerda server action chaqiriladi
  }

  const handleDownloadReport = (reportId: number) => {
    console.log("Hisobot yuklab olinmoqda:", reportId)
    // Bu yerda yuklab olish funksiyasi chaqiriladi
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Hisobotlar</h2>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Clock className="mr-2 h-4 w-4" />
            Rejalashtirilgan
          </Button>
        </div>
      </div>

      {/* Statistika */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami Hisobotlar</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportTemplates.length + recentReports.length}</div>
            <p className="text-xs text-muted-foreground">Yaratilgan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bu Oyda</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Yangi hisobotlar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avtomatik</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Rejalashtirilgan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Umumiy Hajmi</CardTitle>
            <Printer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24.5 MB</div>
            <p className="text-xs text-muted-foreground">Barcha hisobotlar</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Hisobot Yaratish */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Yangi Hisobot Yaratish</CardTitle>
            <CardDescription>Kerakli hisobot turini tanlang va sozlamalarni kiriting</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="shablon" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="shablon">Shablondan</TabsTrigger>
                <TabsTrigger value="maxsus">Maxsus</TabsTrigger>
              </TabsList>

              <TabsContent value="shablon" className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Hisobot Shabloni</label>
                  <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                    <SelectTrigger>
                      <SelectValue placeholder="Shablonni tanlang..." />
                    </SelectTrigger>
                    <SelectContent>
                      {reportTemplates.map((template) => (
                        <SelectItem key={template.id} value={template.id.toString()}>
                          {template.nomi}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Vaqt Oralig'i</label>
                    <Select
                      value={reportConfig.vaqtOralig}
                      onValueChange={(value) => setReportConfig({ ...reportConfig, vaqtOralig: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kun">Bugun</SelectItem>
                        <SelectItem value="hafta">Bu hafta</SelectItem>
                        <SelectItem value="oy">Bu oy</SelectItem>
                        <SelectItem value="yil">Bu yil</SelectItem>
                        <SelectItem value="maxsus">Maxsus oraliq</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Format</label>
                    <Select
                      value={reportConfig.format}
                      onValueChange={(value) => setReportConfig({ ...reportConfig, format: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="excel">Excel</SelectItem>
                        <SelectItem value="csv">CSV</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {reportConfig.vaqtOralig === "maxsus" && (
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Boshlanish Sanasi</label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {format(reportConfig.boshlanishSana, "PPP", { locale: uz })}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={reportConfig.boshlanishSana}
                            onSelect={(date) => date && setReportConfig({ ...reportConfig, boshlanishSana: date })}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Tugash Sanasi</label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {format(reportConfig.tugashSana, "PPP", { locale: uz })}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={reportConfig.tugashSana}
                            onSelect={(date) => date && setReportConfig({ ...reportConfig, tugashSana: date })}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <label className="text-sm font-medium">Qo'shimcha Ma'lumotlar</label>
                  <div className="grid gap-2 md:grid-cols-2">
                    {[
                      "Grafik va diagrammalar",
                      "Xodimlar ro'yxati",
                      "Mukofotlar tarixi",
                      "CO₂ hisob-kitoblari",
                      "Bo'limlar taqqoslashi",
                      "Trend tahlili",
                    ].map((item) => (
                      <div key={item} className="flex items-center space-x-2">
                        <Checkbox
                          id={item}
                          checked={reportConfig.qoshimchaMalumotlar.includes(item)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setReportConfig({
                                ...reportConfig,
                                qoshimchaMalumotlar: [...reportConfig.qoshimchaMalumotlar, item],
                              })
                            } else {
                              setReportConfig({
                                ...reportConfig,
                                qoshimchaMalumotlar: reportConfig.qoshimchaMalumotlar.filter((i) => i !== item),
                              })
                            }
                          }}
                        />
                        <label htmlFor={item} className="text-sm">
                          {item}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="email"
                      checked={reportConfig.emailYuborish}
                      onCheckedChange={(checked) => setReportConfig({ ...reportConfig, emailYuborish: !!checked })}
                    />
                    <label htmlFor="email" className="text-sm">
                      Email orqali yuborish
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="avtomatik"
                      checked={reportConfig.avtomatikYaratish}
                      onCheckedChange={(checked) => setReportConfig({ ...reportConfig, avtomatikYaratish: !!checked })}
                    />
                    <label htmlFor="avtomatik" className="text-sm">
                      Avtomatik yaratish
                    </label>
                  </div>
                </div>

                <Button onClick={handleCreateReport} className="w-full">
                  <FileText className="mr-2 h-4 w-4" />
                  Hisobot Yaratish
                </Button>
              </TabsContent>

              <TabsContent value="maxsus" className="space-y-4">
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="mx-auto h-12 w-12 mb-4" />
                  <p>Maxsus hisobot yaratish funksiyasi tez orada qo'shiladi</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Hisobot Shablonlari */}
        <Card>
          <CardHeader>
            <CardTitle>Hisobot Shablonlari</CardTitle>
            <CardDescription>Mavjud hisobot turlari</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {reportTemplates.map((template) => (
                <div
                  key={template.id}
                  className="p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedTemplate(template.id.toString())}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-sm">{template.nomi}</h4>
                    <Badge variant="outline">{template.format}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{template.tavsif}</p>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{template.oxirgiYaratilgan}</span>
                    <span>{template.hajmi}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* So'nggi Hisobotlar */}
      <Card>
        <CardHeader>
          <CardTitle>So'nggi Hisobotlar</CardTitle>
          <CardDescription>Yaqinda yaratilgan hisobotlar</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-muted">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium">{report.nomi}</p>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <span>{report.yaratilgan}</span>
                      <span>•</span>
                      <span>{report.hajmi}</span>
                      <span>•</span>
                      <Badge variant="outline" className="text-xs">
                        {report.format}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={report.holat === "tayyor" ? "default" : "secondary"}>{report.holat}</Badge>
                  {report.holat === "tayyor" && (
                    <Button variant="outline" size="sm" onClick={() => handleDownloadReport(report.id)}>
                      <Download className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

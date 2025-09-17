"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Bell, Plus, Send, Award, AlertTriangle, CheckCircle, Clock, Trash2 } from "lucide-react"

const notifications = [
  {
    id: 1,
    turi: "mukofot",
    sarlavha: "Aziza Karimova 15 kun ketma-ket topshiriq bajardi",
    matn: "Aziza Karimova xodimi 15 kun ketma-ket ekologik topshiriqlarni bajardi. Mukofot berish tavsiya etiladi.",
    vaqt: "2 soat oldin",
    holat: "yangi",
    qabul_qiluvchi: "Admin",
    prioritet: "yuqori",
  },
  {
    id: 2,
    turi: "ogohlantirish",
    sarlavha: "Havo sifati yomonlashdi - AQI 85",
    matn: "Bugungi havo sifati ko'rsatkichi 85 ga yetdi. Xodimlarga ehtiyot choralarini ko'rish haqida eslatma yuborish kerak.",
    vaqt: "4 soat oldin",
    holat: "o'qilgan",
    qabul_qiluvchi: "Barcha xodimlar",
    prioritet: "o'rta",
  },
  {
    id: 3,
    turi: "yutuq",
    sarlavha: "IT bo'limi oylik maqsadni bajardi",
    matn: "IT bo'limi bu oyda 95% faollik ko'rsatkichiga erishdi va oylik maqsadni muvaffaqiyatli bajardi.",
    vaqt: "1 kun oldin",
    holat: "o'qilgan",
    qabul_qiluvchi: "IT bo'limi",
    prioritet: "past",
  },
  {
    id: 4,
    turi: "eslatma",
    sarlavha: "Haftalik hisobot tayyorlash vaqti",
    matn: "Haftalik faollik hisobotini tayyorlash va yuborish vaqti keldi.",
    vaqt: "2 kun oldin",
    holat: "bajarildi",
    qabul_qiluvchi: "Admin",
    prioritet: "o'rta",
  },
  {
    id: 5,
    turi: "mukofot",
    sarlavha: "Bobur Toshmatov yangi darajaga ko'tarildi",
    matn: "Bobur Toshmatov 'Yashil Jangchi' darajasiga ko'tarildi. Tabriklaymiz!",
    vaqt: "3 kun oldin",
    holat: "o'qilgan",
    qabul_qiluvchi: "Bobur Toshmatov",
    prioritet: "yuqori",
  },
]

const notificationTypes = {
  mukofot: { label: "Mukofot", icon: Award, color: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  ogohlantirish: { label: "Ogohlantirish", icon: AlertTriangle, color: "bg-red-100 text-red-800 border-red-200" },
  yutuq: { label: "Yutuq", icon: CheckCircle, color: "bg-green-100 text-green-800 border-green-200" },
  eslatma: { label: "Eslatma", icon: Clock, color: "bg-blue-100 text-blue-800 border-blue-200" },
}

const statusColors = {
  yangi: "bg-blue-100 text-blue-800",
  "o'qilgan": "bg-gray-100 text-gray-800",
  bajarildi: "bg-green-100 text-green-800",
}

const priorityColors = {
  yuqori: "bg-red-100 text-red-800",
  "o'rta": "bg-yellow-100 text-yellow-800",
  past: "bg-green-100 text-green-800",
}

export default function NotificationsPage() {
  const [selectedTab, setSelectedTab] = useState("barchasi")
  const [newNotification, setNewNotification] = useState({
    turi: "eslatma",
    sarlavha: "",
    matn: "",
    qabul_qiluvchi: "barcha",
    prioritet: "o'rta",
    avtomatik: false,
  })

  const filteredNotifications = notifications.filter((notification) => {
    if (selectedTab === "barchasi") return true
    return notification.turi === selectedTab
  })

  const handleSendNotification = () => {
    console.log("Bildirishnoma yuborildi:", newNotification)
    // Bu yerda server action chaqiriladi
    setNewNotification({
      turi: "eslatma",
      sarlavha: "",
      matn: "",
      qabul_qiluvchi: "barcha",
      prioritet: "o'rta",
      avtomatik: false,
    })
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Bildirishnomalar</h2>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Bell className="mr-2 h-4 w-4" />
            Sozlamalar
          </Button>
        </div>
      </div>

      {/* Statistika */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami Bildirishnomalar</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.length}</div>
            <p className="text-xs text-muted-foreground">Bu oyda</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Yangi</CardTitle>
            <Badge variant="secondary">{notifications.filter((n) => n.holat === "yangi").length}</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.filter((n) => n.holat === "yangi").length}</div>
            <p className="text-xs text-muted-foreground">O'qilmagan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Yuqori Prioritet</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.filter((n) => n.prioritet === "yuqori").length}</div>
            <p className="text-xs text-muted-foreground">Tezkor harakat kerak</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bajarildi</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.filter((n) => n.holat === "bajarildi").length}</div>
            <p className="text-xs text-muted-foreground">Tugallangan</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Bildirishnomalar Ro'yxati */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Bildirishnomalar Ro'yxati</CardTitle>
            <CardDescription>Barcha tizim bildirishnomalari</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="barchasi">Barchasi</TabsTrigger>
                <TabsTrigger value="mukofot">Mukofot</TabsTrigger>
                <TabsTrigger value="ogohlantirish">Ogohlantirish</TabsTrigger>
                <TabsTrigger value="yutuq">Yutuq</TabsTrigger>
                <TabsTrigger value="eslatma">Eslatma</TabsTrigger>
              </TabsList>

              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {filteredNotifications.map((notification) => {
                  const typeConfig = notificationTypes[notification.turi as keyof typeof notificationTypes]
                  const IconComponent = typeConfig.icon

                  return (
                    <div
                      key={notification.id}
                      className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className={`p-2 rounded-lg ${typeConfig.color}`}>
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{notification.sarlavha}</h4>
                          <div className="flex items-center space-x-2">
                            <Badge
                              variant="outline"
                              className={priorityColors[notification.prioritet as keyof typeof priorityColors]}
                            >
                              {notification.prioritet}
                            </Badge>
                            <Badge
                              variant="outline"
                              className={statusColors[notification.holat as keyof typeof statusColors]}
                            >
                              {notification.holat}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{notification.matn}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Qabul qiluvchi: {notification.qabul_qiluvchi}</span>
                          <span>{notification.vaqt}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                })}
              </div>
            </Tabs>
          </CardContent>
        </Card>

        {/* Yangi Bildirishnoma Yaratish */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Yangi Bildirishnoma
            </CardTitle>
            <CardDescription>Xodimlarga bildirishnoma yuborish</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Turi</label>
              <Select
                value={newNotification.turi}
                onValueChange={(value) => setNewNotification({ ...newNotification, turi: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="eslatma">Eslatma</SelectItem>
                  <SelectItem value="mukofot">Mukofot</SelectItem>
                  <SelectItem value="ogohlantirish">Ogohlantirish</SelectItem>
                  <SelectItem value="yutuq">Yutuq</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Sarlavha</label>
              <Input
                placeholder="Bildirishnoma sarlavhasi..."
                value={newNotification.sarlavha}
                onChange={(e) => setNewNotification({ ...newNotification, sarlavha: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Matn</label>
              <Textarea
                placeholder="Bildirishnoma matni..."
                value={newNotification.matn}
                onChange={(e) => setNewNotification({ ...newNotification, matn: e.target.value })}
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Qabul qiluvchi</label>
              <Select
                value={newNotification.qabul_qiluvchi}
                onValueChange={(value) => setNewNotification({ ...newNotification, qabul_qiluvchi: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="barcha">Barcha xodimlar</SelectItem>
                  <SelectItem value="it">IT bo'limi</SelectItem>
                  <SelectItem value="marketing">Marketing bo'limi</SelectItem>
                  <SelectItem value="hr">HR bo'limi</SelectItem>
                  <SelectItem value="moliya">Moliya bo'limi</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Prioritet</label>
              <Select
                value={newNotification.prioritet}
                onValueChange={(value) => setNewNotification({ ...newNotification, prioritet: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="past">Past</SelectItem>
                  <SelectItem value="o'rta">O'rta</SelectItem>
                  <SelectItem value="yuqori">Yuqori</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="avtomatik"
                checked={newNotification.avtomatik}
                onCheckedChange={(checked) => setNewNotification({ ...newNotification, avtomatik: checked })}
              />
              <label htmlFor="avtomatik" className="text-sm font-medium">
                Avtomatik yuborish
              </label>
            </div>

            <Button onClick={handleSendNotification} className="w-full">
              <Send className="mr-2 h-4 w-4" />
              Yuborish
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

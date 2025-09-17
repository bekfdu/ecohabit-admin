"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Settings, Bell, Users, Shield, Database, Save, Download } from "lucide-react"

const systemSettings = {
  umumiy: {
    tizimNomi: "EcoHabit Admin Panel",
    versiya: "1.0.0",
    til: "uz",
    vaqtZonasi: "Asia/Tashkent",
    avtomatikYangilanish: true,
    xatolarniYuborish: true,
  },
  bildirishnomalar: {
    emailBildirishnomalar: true,
    pushBildirishnomalar: false,
    haftalikHisobot: true,
    oylikHisobot: true,
    mukofotBildirish: true,
    ogohlantirishlar: true,
  },
  xodimlar: {
    yangiXodimAvtomatikQoshish: false,
    standartDaraja: "Yashil Boshlovchi",
    maksimalXodimlarSoni: 500,
    faollikVaqti: 30,
    avtomatikMukofot: true,
  },
  xavfsizlik: {
    ikki_faktorliAutentifikatsiya: false,
    parolMuddati: 90,
    sessiyaMuddati: 24,
    loginUrinishlari: 5,
    ipCheklash: false,
  },
}

export default function SettingsPage() {
  const [settings, setSettings] = useState(systemSettings)
  const [unsavedChanges, setUnsavedChanges] = useState(false)

  const handleSettingChange = (category: string, key: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value,
      },
    }))
    setUnsavedChanges(true)
  }

  const handleSaveSettings = () => {
    console.log("Sozlamalar saqlandi:", settings)
    setUnsavedChanges(false)
    // Bu yerda server action chaqiriladi
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Sozlamalar</h2>
        <div className="flex items-center space-x-2">
          {unsavedChanges && <Badge variant="secondary">Saqlanmagan o'zgarishlar</Badge>}
          <Button onClick={handleSaveSettings} disabled={!unsavedChanges}>
            <Save className="mr-2 h-4 w-4" />
            Saqlash
          </Button>
        </div>
      </div>

      <Tabs defaultValue="umumiy" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="umumiy" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Umumiy
          </TabsTrigger>
          <TabsTrigger value="bildirishnomalar" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Bildirishnomalar
          </TabsTrigger>
          <TabsTrigger value="xodimlar" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Xodimlar
          </TabsTrigger>
          <TabsTrigger value="xavfsizlik" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Xavfsizlik
          </TabsTrigger>
          <TabsTrigger value="malumotlar" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Ma'lumotlar
          </TabsTrigger>
        </TabsList>

        {/* Umumiy Sozlamalar */}
        <TabsContent value="umumiy" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tizim Sozlamalari</CardTitle>
              <CardDescription>Asosiy tizim sozlamalari va konfiguratsiya</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="tizimNomi">Tizim Nomi</Label>
                  <Input
                    id="tizimNomi"
                    value={settings.umumiy.tizimNomi}
                    onChange={(e) => handleSettingChange("umumiy", "tizimNomi", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="versiya">Versiya</Label>
                  <Input id="versiya" value={settings.umumiy.versiya} disabled />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="til">Til</Label>
                  <Select
                    value={settings.umumiy.til}
                    onValueChange={(value) => handleSettingChange("umumiy", "til", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="uz">O'zbek</SelectItem>
                      <SelectItem value="ru">Русский</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vaqtZonasi">Vaqt Zonasi</Label>
                  <Select
                    value={settings.umumiy.vaqtZonasi}
                    onValueChange={(value) => handleSettingChange("umumiy", "vaqtZonasi", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Asia/Tashkent">Toshkent (UTC+5)</SelectItem>
                      <SelectItem value="Asia/Almaty">Almaty (UTC+6)</SelectItem>
                      <SelectItem value="Europe/Moscow">Moskva (UTC+3)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Avtomatik Yangilanish</Label>
                    <p className="text-sm text-muted-foreground">Tizim avtomatik yangilanishlarni qabul qilish</p>
                  </div>
                  <Switch
                    checked={settings.umumiy.avtomatikYangilanish}
                    onCheckedChange={(checked) => handleSettingChange("umumiy", "avtomatikYangilanish", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Xatolarni Yuborish</Label>
                    <p className="text-sm text-muted-foreground">Tizim xatolarini ishlab chiquvchilarga yuborish</p>
                  </div>
                  <Switch
                    checked={settings.umumiy.xatolarniYuborish}
                    onCheckedChange={(checked) => handleSettingChange("umumiy", "xatolarniYuborish", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Bildirishnomalar */}
        <TabsContent value="bildirishnomalar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Bildirishnoma Sozlamalari</CardTitle>
              <CardDescription>Tizim bildirishnomalari va eslatmalar sozlamalari</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Bildirishnomalar</Label>
                    <p className="text-sm text-muted-foreground">Email orqali bildirishnoma yuborish</p>
                  </div>
                  <Switch
                    checked={settings.bildirishnomalar.emailBildirishnomalar}
                    onCheckedChange={(checked) =>
                      handleSettingChange("bildirishnomalar", "emailBildirishnomalar", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Push Bildirishnomalar</Label>
                    <p className="text-sm text-muted-foreground">Brauzer push bildirishnomalari</p>
                  </div>
                  <Switch
                    checked={settings.bildirishnomalar.pushBildirishnomalar}
                    onCheckedChange={(checked) =>
                      handleSettingChange("bildirishnomalar", "pushBildirishnomalar", checked)
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Haftalik Hisobot</Label>
                    <p className="text-sm text-muted-foreground">Har hafta avtomatik hisobot yuborish</p>
                  </div>
                  <Switch
                    checked={settings.bildirishnomalar.haftalikHisobot}
                    onCheckedChange={(checked) => handleSettingChange("bildirishnomalar", "haftalikHisobot", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Oylik Hisobot</Label>
                    <p className="text-sm text-muted-foreground">Har oy avtomatik hisobot yuborish</p>
                  </div>
                  <Switch
                    checked={settings.bildirishnomalar.oylikHisobot}
                    onCheckedChange={(checked) => handleSettingChange("bildirishnomalar", "oylikHisobot", checked)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Mukofot Bildirish</Label>
                    <p className="text-sm text-muted-foreground">Xodim mukofot olganda bildirishnoma</p>
                  </div>
                  <Switch
                    checked={settings.bildirishnomalar.mukofotBildirish}
                    onCheckedChange={(checked) => handleSettingChange("bildirishnomalar", "mukofotBildirish", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Ogohlantirishlar</Label>
                    <p className="text-sm text-muted-foreground">Tizim ogohlantirishlari va xatolar</p>
                  </div>
                  <Switch
                    checked={settings.bildirishnomalar.ogohlantirishlar}
                    onCheckedChange={(checked) => handleSettingChange("bildirishnomalar", "ogohlantirishlar", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Xodimlar */}
        <TabsContent value="xodimlar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Xodimlar Sozlamalari</CardTitle>
              <CardDescription>Xodimlar boshqaruvi va faollik sozlamalari</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="standartDaraja">Standart Daraja</Label>
                  <Select
                    value={settings.xodimlar.standartDaraja}
                    onValueChange={(value) => handleSettingChange("xodimlar", "standartDaraja", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yashil Boshlovchi">Yashil Boshlovchi</SelectItem>
                      <SelectItem value="Eko Himoyachi">Eko Himoyachi</SelectItem>
                      <SelectItem value="Yashil Jangchi">Yashil Jangchi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maksimalXodimlar">Maksimal Xodimlar Soni</Label>
                  <Input
                    id="maksimalXodimlar"
                    type="number"
                    value={settings.xodimlar.maksimalXodimlarSoni}
                    onChange={(e) =>
                      handleSettingChange("xodimlar", "maksimalXodimlarSoni", Number.parseInt(e.target.value))
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="faollikVaqti">Faollik Vaqti (kun)</Label>
                <Input
                  id="faollikVaqti"
                  type="number"
                  value={settings.xodimlar.faollikVaqti}
                  onChange={(e) => handleSettingChange("xodimlar", "faollikVaqti", Number.parseInt(e.target.value))}
                />
                <p className="text-sm text-muted-foreground">
                  Xodim necha kun faollik ko'rsatmasa "nofaol" hisoblanadi
                </p>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Yangi Xodimni Avtomatik Qo'shish</Label>
                    <p className="text-sm text-muted-foreground">Yangi xodim ro'yxatdan o'tganda avtomatik qo'shish</p>
                  </div>
                  <Switch
                    checked={settings.xodimlar.yangiXodimAvtomatikQoshish}
                    onCheckedChange={(checked) =>
                      handleSettingChange("xodimlar", "yangiXodimAvtomatikQoshish", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Avtomatik Mukofot</Label>
                    <p className="text-sm text-muted-foreground">
                      Ma'lum yutuqlarga erishganda avtomatik mukofot berish
                    </p>
                  </div>
                  <Switch
                    checked={settings.xodimlar.avtomatikMukofot}
                    onCheckedChange={(checked) => handleSettingChange("xodimlar", "avtomatikMukofot", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Xavfsizlik */}
        <TabsContent value="xavfsizlik" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Xavfsizlik Sozlamalari</CardTitle>
              <CardDescription>Tizim xavfsizligi va autentifikatsiya sozlamalari</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="parolMuddati">Parol Muddati (kun)</Label>
                  <Input
                    id="parolMuddati"
                    type="number"
                    value={settings.xavfsizlik.parolMuddati}
                    onChange={(e) => handleSettingChange("xavfsizlik", "parolMuddati", Number.parseInt(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sessiyaMuddati">Sessiya Muddati (soat)</Label>
                  <Input
                    id="sessiyaMuddati"
                    type="number"
                    value={settings.xavfsizlik.sessiyaMuddati}
                    onChange={(e) =>
                      handleSettingChange("xavfsizlik", "sessiyaMuddati", Number.parseInt(e.target.value))
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="loginUrinishlari">Maksimal Login Urinishlari</Label>
                <Input
                  id="loginUrinishlari"
                  type="number"
                  value={settings.xavfsizlik.loginUrinishlari}
                  onChange={(e) =>
                    handleSettingChange("xavfsizlik", "loginUrinishlari", Number.parseInt(e.target.value))
                  }
                />
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Ikki Faktorli Autentifikatsiya</Label>
                    <p className="text-sm text-muted-foreground">Qo'shimcha xavfsizlik uchun 2FA yoqish</p>
                  </div>
                  <Switch
                    checked={settings.xavfsizlik.ikki_faktorliAutentifikatsiya}
                    onCheckedChange={(checked) =>
                      handleSettingChange("xavfsizlik", "ikki_faktorliAutentifikatsiya", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>IP Cheklash</Label>
                    <p className="text-sm text-muted-foreground">Ma'lum IP manzillardan kirish cheklash</p>
                  </div>
                  <Switch
                    checked={settings.xavfsizlik.ipCheklash}
                    onCheckedChange={(checked) => handleSettingChange("xavfsizlik", "ipCheklash", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Ma'lumotlar */}
        <TabsContent value="malumotlar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Ma'lumotlar Boshqaruvi</CardTitle>
              <CardDescription>Ma'lumotlar bazasi va zaxira nusxa sozlamalari</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Zaxira Nusxa</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full">
                      <Database className="mr-2 h-4 w-4" />
                      Zaxira Yaratish
                    </Button>
                    <p className="text-xs text-muted-foreground">Oxirgi zaxira: 2024-01-15 14:30</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Ma'lumotlarni Eksport</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" />
                      Eksport Qilish
                    </Button>
                    <p className="text-xs text-muted-foreground">Barcha ma'lumotlarni yuklab olish</p>
                  </CardContent>
                </Card>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                  <h4 className="font-medium text-red-800 mb-2">Xavfli Amallar</h4>
                  <p className="text-sm text-red-600 mb-3">
                    Quyidagi amallar qaytarib bo'lmaydigan o'zgarishlar kiritadi
                  </p>
                  <div className="space-y-2">
                    <Button variant="destructive" size="sm">
                      Barcha Ma'lumotlarni O'chirish
                    </Button>
                    <Button variant="destructive" size="sm">
                      Tizimni Qayta Tiklash
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Search, Filter, Eye, Award, TrendingUp } from "lucide-react"
import Link from "next/link"

const employees = [
  {
    id: 1,
    ism: "Aziza Karimova",
    email: "aziza.karimova@company.uz",
    daraja: "Eko Ustoz",
    ball: 2450,
    ketmaKet: 15,
    faollik: 95,
    oxirgiKirish: "2 soat oldin",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    ism: "Bobur Toshmatov",
    email: "bobur.toshmatov@company.uz",
    daraja: "Yashil Jangchi",
    ball: 2380,
    ketmaKet: 12,
    faollik: 88,
    oxirgiKirish: "1 kun oldin",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    ism: "Dilnoza Rahimova",
    email: "dilnoza.rahimova@company.uz",
    daraja: "Yashil Jangchi",
    ball: 2290,
    ketmaKet: 18,
    faollik: 92,
    oxirgiKirish: "30 daqiqa oldin",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    ism: "Eldor Nazarov",
    email: "eldor.nazarov@company.uz",
    daraja: "Eko Himoyachi",
    ball: 2150,
    ketmaKet: 9,
    faollik: 78,
    oxirgiKirish: "3 soat oldin",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    ism: "Feruza Abdullayeva",
    email: "feruza.abdullayeva@company.uz",
    daraja: "Eko Himoyachi",
    ball: 2080,
    ketmaKet: 14,
    faollik: 85,
    oxirgiKirish: "1 soat oldin",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 6,
    ism: "Gulnora Ismoilova",
    email: "gulnora.ismoilova@company.uz",
    daraja: "Yashil Boshlovchi",
    ball: 1890,
    ketmaKet: 7,
    faollik: 72,
    oxirgiKirish: "2 kun oldin",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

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

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDaraja, setSelectedDaraja] = useState("all")

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.ism.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDaraja = selectedDaraja === "all" || employee.daraja === selectedDaraja
    return matchesSearch && matchesDaraja
  })

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Xodimlar</h2>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Award className="mr-2 h-4 w-4" />
            Mukofot Berish
          </Button>
        </div>
      </div>

      {/* Statistika Kartalari */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami Xodimlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employees.length}</div>
            <p className="text-xs text-muted-foreground">Ro'yxatga olingan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faol Xodimlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employees.filter((e) => e.faollik > 80).length}</div>
            <p className="text-xs text-muted-foreground">80%+ faollik bilan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">O'rtacha Ball</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(employees.reduce((sum, e) => sum + e.ball, 0) / employees.length)}
            </div>
            <p className="text-xs text-muted-foreground">XP ballari</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eng Uzun Seriya</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.max(...employees.map((e) => e.ketmaKet))}</div>
            <p className="text-xs text-muted-foreground">kun ketma-ket</p>
          </CardContent>
        </Card>
      </div>

      {/* Qidiruv va Filtrlar */}
      <Card>
        <CardHeader>
          <CardTitle>Xodimlar Ro'yxati</CardTitle>
          <CardDescription>Barcha xodimlarning faoliyati va statistikasi</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Xodim ismini qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={selectedDaraja} onValueChange={setSelectedDaraja}>
              <SelectTrigger className="w-[200px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Darajani tanlang" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Barcha darajalar</SelectItem>
                <SelectItem value="Eko Ustoz">Eko Ustoz</SelectItem>
                <SelectItem value="Yashil Jangchi">Yashil Jangchi</SelectItem>
                <SelectItem value="Eko Himoyachi">Eko Himoyachi</SelectItem>
                <SelectItem value="Yashil Boshlovchi">Yashil Boshlovchi</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Xodim</TableHead>
                <TableHead>Daraja</TableHead>
                <TableHead>XP Ballari</TableHead>
                <TableHead>Ketma-ket Kunlar</TableHead>
                <TableHead>Faollik</TableHead>
                <TableHead>Oxirgi Kirish</TableHead>
                <TableHead className="text-right">Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={employee.avatar || "/placeholder.svg"} alt={employee.ism} />
                        <AvatarFallback>
                          {employee.ism
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{employee.ism}</div>
                        <div className="text-sm text-muted-foreground">{employee.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getDarajaBadgeColor(employee.daraja)}>
                      {employee.daraja}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{employee.ball.toLocaleString()}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span>{employee.ketmaKet} kun</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="text-sm font-medium">{employee.faollik}%</div>
                      <Progress value={employee.faollik} className="w-16" />
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{employee.oxirgiKirish}</TableCell>
                  <TableCell className="text-right">
                    <Link href={`/employees/${employee.id}`}>
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        Ko'rish
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

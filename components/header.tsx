"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bell, Search, User, LogOut, Settings } from "lucide-react"

export function Header() {
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-white/80 backdrop-blur-md px-4 lg:h-[70px] lg:px-6 shadow-sm">
      <div className="flex-1">
        <form>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 text-muted-foreground -translate-y-1/2" />
            <Input
              type="search"
              placeholder="Xodimlarni qidirish..."
              className="w-full appearance-none bg-white/50 pl-10 shadow-sm border-slate-200 focus:border-blue-400 focus:ring-blue-400/20 md:w-2/3 lg:w-1/3 h-11 rounded-xl"
            />
          </div>
        </form>
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          className="relative h-11 w-11 rounded-xl border-slate-200 bg-white/50 hover:bg-white/80 shadow-sm transition-all duration-200 hover:shadow-md"
        >
          <Bell className="h-4 w-4" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs bg-gradient-to-r from-red-500 to-red-600 border-2 border-white shadow-lg">
            3
          </Badge>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="relative h-11 w-11 rounded-xl hover:bg-white/80 transition-all duration-200 hover:shadow-md"
            >
              <Avatar className="h-9 w-9 ring-2 ring-white shadow-md">
                <AvatarImage src="/placeholder.svg?height=36&width=36" alt="Admin" />
                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold">
                  AD
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-56 bg-white/95 backdrop-blur-md border-slate-200 shadow-xl rounded-xl"
          >
            <DropdownMenuLabel className="font-semibold text-slate-700">Mening Hisobim</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-slate-200" />
            <DropdownMenuItem className="gap-2 py-2 hover:bg-slate-100 rounded-lg mx-1">
              <User className="h-4 w-4 text-slate-600" />
              <span>Profil</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 py-2 hover:bg-slate-100 rounded-lg mx-1">
              <Settings className="h-4 w-4 text-slate-600" />
              <span>Sozlamalar</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-slate-200" />
            <DropdownMenuItem className="gap-2 py-2 hover:bg-red-50 text-red-600 rounded-lg mx-1">
              <LogOut className="h-4 w-4" />
              <span>Chiqish</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

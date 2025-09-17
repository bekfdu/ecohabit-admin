"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, BarChart3, Calendar, Bell, FileText, Settings, Leaf } from "lucide-react"

const sidebarNavItems = [
  {
    title: "Boshqaruv Paneli",
    href: "/",
    icon: LayoutDashboard,
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Xodimlar",
    href: "/employees",
    icon: Users,
    color: "from-green-500 to-green-600",
  },
  {
    title: "Haftalik Daşbord",
    href: "/analytics/weekly",
    icon: BarChart3,
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "Oylik Daşbord",
    href: "/analytics/monthly",
    icon: Calendar,
    color: "from-orange-500 to-orange-600",
  },
  {
    title: "Yillik Daşbord",
    href: "/analytics/yearly",
    icon: Calendar,
    color: "from-red-500 to-red-600",
  },
  {
    title: "Bildirishnomalar",
    href: "/notifications",
    icon: Bell,
    color: "from-yellow-500 to-yellow-600",
  },
  {
    title: "Hisobotlar",
    href: "/reports",
    icon: FileText,
    color: "from-indigo-500 to-indigo-600",
  },
  {
    title: "Sozlamalar",
    href: "/settings",
    icon: Settings,
    color: "from-gray-500 to-gray-600",
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="pb-12 w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-blue-500/5"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-green-500/10 to-transparent"></div>

      <div className="space-y-4 py-6 relative z-10">
        <div className="px-4 py-2">
          {/* Logo section with enhanced styling */}
          <div className="flex items-center gap-3 mb-8 p-3 rounded-xl bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-sm border border-white/10">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-green-400 to-blue-500 shadow-lg">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">EcoHabit</h2>
              <p className="text-xs text-green-200">Admin Panel</p>
            </div>
          </div>

          <div className="space-y-2">
            <nav className="grid items-start gap-2">
              {sidebarNavItems.map((item, index) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={index} href={item.href}>
                    <Button
                      variant="ghost"
                      className={cn(
                        "w-full justify-start gap-3 h-12 text-left transition-all duration-200 group relative overflow-hidden",
                        isActive
                          ? "bg-gradient-to-r from-white/20 to-white/10 text-white shadow-lg border border-white/20"
                          : "text-slate-300 hover:text-white hover:bg-white/10",
                      )}
                    >
                      {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-lg"></div>
                      )}
                      <div
                        className={cn(
                          "p-2 rounded-lg transition-all duration-200 relative z-10",
                          isActive ? `bg-gradient-to-r ${item.color} shadow-lg` : "bg-white/10 group-hover:bg-white/20",
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="relative z-10 font-medium">{item.title}</span>
                      {isActive && <div className="absolute right-2 w-2 h-2 bg-green-400 rounded-full shadow-lg"></div>}
                    </Button>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-blue-500/10 to-transparent"></div>
    </div>
  )
}

"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Home, BookOpen, Trophy, History, User, Settings, LogOut, Bell, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const toggleNav = () => setIsOpen(!isOpen)
  const closeNav = () => setIsOpen(false)

  // Don't show mobile nav on auth pages
  if (pathname === "/login" || pathname === "/daftar" || pathname === "/reset-password") {
    return null
  }

  const isActive = (path: string) => pathname === path

  const userNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/dashboard/riwayat", label: "Riwayat Tryout", icon: History },
    { href: "/dashboard/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/dashboard/profil", label: "Profil", icon: User },
    { href: "/bantuan", label: "Bantuan", icon: BookOpen },
  ]

  const adminNavItems = [
    { href: "/admin", label: "Dashboard Admin", icon: Home },
    { href: "/admin/konten", label: "Manajemen Konten", icon: BookOpen },
    { href: "/admin/penjualan", label: "Penjualan", icon: ShoppingCart },
    { href: "/admin/pengguna", label: "Pengguna", icon: User },
    { href: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
  ]

  const publicNavItems = [
    { href: "/", label: "Beranda", icon: Home },
    { href: "/#paket", label: "Paket Tryout", icon: BookOpen },
    { href: "/#testimoni", label: "Testimoni", icon: Trophy },
    { href: "/bantuan", label: "Bantuan", icon: BookOpen },
  ]

  const navItems = user?.role === "admin" ? adminNavItems : user ? userNavItems : publicNavItems

  return (
    <>
      {/* Mobile Nav Toggle - Only show on mobile */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button variant="outline" size="sm" onClick={toggleNav} className="bg-white shadow-lg">
          {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={closeNav} />}

      {/* Mobile Navigation Sidebar */}
      <div
        className={`
        fixed top-0 left-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <Link href="/" className="flex items-center space-x-2" onClick={closeNav}>
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SD</span>
              </div>
              <span className="font-bold text-lg text-gray-900">Sobat Dinas</span>
            </Link>
            <Button variant="ghost" size="sm" onClick={closeNav}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* User Info */}
          {user && (
            <div className="p-4 border-b bg-gray-50">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                      user.role === "admin" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {user.role === "admin" ? "Admin" : "Member"}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto py-4">
            <div className="space-y-1 px-2">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeNav}
                    className={`
                      flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                      ${
                        isActive(item.href)
                          ? "bg-blue-100 text-blue-700"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>

            {/* Quick Actions for logged in users */}
            {user && (
              <div className="mt-6 px-2">
                <div className="border-t pt-4">
                  <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Quick Actions
                  </p>
                  <div className="space-y-1">
                    <Link
                      href="/dashboard"
                      onClick={closeNav}
                      className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    >
                      <Bell className="w-5 h-5" />
                      <span>Notifikasi</span>
                      <span className="ml-auto bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded-full">3</span>
                    </Link>
                    {user.role !== "admin" && (
                      <Link
                        href="/beli/rekomendasi"
                        onClick={closeNav}
                        className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        <span>Beli Paket</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </nav>

          {/* Footer */}
          <div className="border-t p-4">
            {user ? (
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
                onClick={() => {
                  logout()
                  closeNav()
                }}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Keluar
              </Button>
            ) : (
              <div className="space-y-2">
                <Link href="/login" onClick={closeNav}>
                  <Button className="w-full">Masuk</Button>
                </Link>
                <Link href="/daftar" onClick={closeNav}>
                  <Button variant="outline" className="w-full bg-transparent">
                    Daftar
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

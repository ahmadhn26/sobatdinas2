"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Bell, ShoppingCart } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SD</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Sobat Dinas</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/#home" className="text-gray-700 hover:text-blue-600">
              Beranda
            </Link>
            <Link href="/#paket" className="text-gray-700 hover:text-blue-600">
              Paket Tryout
            </Link>
            <Link href="/#keunggulan" className="text-gray-700 hover:text-blue-600">
              Keunggulan
            </Link>
            <Link href="/#testimoni" className="text-gray-700 hover:text-blue-600">
              Testimoni
            </Link>
            <Link href="/#faq" className="text-gray-700 hover:text-blue-600">
              FAQ
            </Link>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <Button variant="ghost" size="sm">
                  <Bell className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <ShoppingCart className="w-4 h-4" />
                </Button>
                <Button onClick={logout} variant="outline" size="sm">
                  Keluar
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="outline" size="sm">
                  <Link href="/daftar">Daftar</Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/login">Masuk</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link href="/#home" className="text-gray-700 hover:text-blue-600 px-2 py-1">
                Beranda
              </Link>
              <Link href="/#paket" className="text-gray-700 hover:text-blue-600 px-2 py-1">
                Paket Tryout
              </Link>
              <Link href="/#keunggulan" className="text-gray-700 hover:text-blue-600 px-2 py-1">
                Keunggulan
              </Link>
              <Link href="/#testimoni" className="text-gray-700 hover:text-blue-600 px-2 py-1">
                Testimoni
              </Link>
              <Link href="/#faq" className="text-gray-700 hover:text-blue-600 px-2 py-1">
                FAQ
              </Link>

              <div className="pt-4 border-t border-gray-200">
                {user ? (
                  <>
                    <div className="flex items-center space-x-2 px-2 py-1 mb-2">
                      <span className="text-sm text-gray-600">Halo, {user.name}</span>
                    </div>
                    <Link href="/dashboard" className="block text-gray-700 hover:text-blue-600 px-2 py-1">
                      Dashboard
                    </Link>
                    <button
                      onClick={logout}
                      className="block text-left text-gray-700 hover:text-blue-600 px-2 py-1 w-full"
                    >
                      Keluar
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col space-y-2">
                    <Button asChild variant="outline" size="sm" className="mx-2 bg-transparent">
                      <Link href="/daftar">Daftar</Link>
                    </Button>
                    <Button asChild size="sm" className="mx-2">
                      <Link href="/login">Masuk</Link>
                    </Button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

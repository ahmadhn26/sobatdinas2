"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Trophy,
  Target,
  TrendingUp,
  Play,
  ShoppingCart,
  Bell,
  User,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react"
import Link from "next/link"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useEffect, useState } from "react"

interface DashboardStats {
  tryoutsDone: number
  totalTryouts: number
  averageScore: number
  highestScore: number
  bestRank: number
  totalParticipants: number
}

interface ActivePackage {
  id: number
  name: string
  progress: number
  remaining: number
  total: number
  expiresAt: string
}

interface RecommendedPackage {
  id: number
  name: string
  price: number
  originalPrice: number
  features: string[]
  popular: boolean
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    tryoutsDone: 0,
    totalTryouts: 0,
    averageScore: 0,
    highestScore: 0,
    bestRank: 0,
    totalParticipants: 0,
  })
  const [activePackages, setActivePackages] = useState<ActivePackage[]>([])
  const [recommendedPackages, setRecommendedPackages] = useState<RecommendedPackage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, packagesRes, recommendedRes] = await Promise.all([
          fetch("/api/dashboard/stats"),
          fetch("/api/dashboard/packages"),
          fetch("/api/dashboard/recommended"),
        ])

        if (statsRes.ok) {
          const statsData = await statsRes.json()
          setStats(statsData)
        }

        if (packagesRes.ok) {
          const packagesData = await packagesRes.json()
          setActivePackages(packagesData)
        }

        if (recommendedRes.ok) {
          const recommendedData = await recommendedRes.json()
          setRecommendedPackages(recommendedData)
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">SD</span>
              </div>
              <span className="font-bold text-xl text-blue-900">Sobat Dinas</span>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/dashboard" className="text-sm font-medium text-blue-600">
                Dashboard
              </Link>
              <Link href="/dashboard/beli-paket" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Beli Paket Tryout
              </Link>
              <Link href="/dashboard/riwayat" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Riwayat Tryout
              </Link>
              <Link href="/dashboard/leaderboard" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Leaderboard
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <ShoppingCart className="h-4 w-4" />
                <Badge variant="destructive" className="ml-1 h-5 w-5 p-0 text-xs">
                  2
                </Badge>
              </Button>
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <User className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profil Saya</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Ganti Password</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <HelpCircle className="mr-2 h-4 w-4" />
                    <span>Bantuan</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Keluar</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">Selamat Datang, Pejuang CPNS!</h1>
          <p className="text-gray-600">Mari lanjutkan persiapan SKD-mu hari ini</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tryout Dikerjakan</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {stats.tryoutsDone}/{stats.totalTryouts}
              </div>
              <p className="text-xs text-muted-foreground">Total tryout tersedia</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rata-rata Skor SKD</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.averageScore}</div>
              <p className="text-xs text-muted-foreground">Skor rata-rata kamu</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skor Tertinggi</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.highestScore}</div>
              <p className="text-xs text-muted-foreground">Skor terbaik kamu</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Peringkat Terbaik</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">#{stats.bestRank || "N/A"}</div>
              <p className="text-xs text-muted-foreground">dari {stats.totalParticipants} peserta</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Active Packages */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Paket Tryout Aktifmu</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Lanjutkan mengerjakan tryout yang belum selesai
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {activePackages.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500 mb-4">Belum ada paket tryout aktif</p>
                    <Button asChild>
                      <Link href="/beli/rekomendasi">Beli Paket Tryout</Link>
                    </Button>
                  </div>
                ) : (
                  activePackages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4"
                    >
                      <div className="space-y-1 flex-1">
                        <h3 className="font-medium">{pkg.name}</h3>
                        <p className="text-sm text-gray-600">Sisa: {pkg.remaining} tryout</p>
                        <div className="flex items-center space-x-2">
                          <Progress value={pkg.progress} className="w-20 sm:w-24" />
                          <span className="text-xs text-gray-500">{pkg.progress}% selesai</span>
                        </div>
                      </div>
                      <Button asChild size="sm" className="w-full sm:w-auto">
                        <Link href={`/dashboard/paket/${pkg.packageId || pkg.id}`}>
                          <Play className="h-4 w-4 mr-2" />
                          Lihat Sesi Tryout
                        </Link>
                      </Button>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recommended Packages */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Tingkatkan Persiapanmu</CardTitle>
                <CardDescription>Paket lain yang mungkin kamu butuhkan</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recommendedPackages.map((pkg) => (
                  <div key={pkg.id} className="p-4 border rounded-lg">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">{pkg.name}</h3>
                        {pkg.popular && (
                          <Badge variant="secondary" className="text-xs">
                            Popular
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-blue-600">Rp{pkg.price.toLocaleString()}</span>
                        {pkg.originalPrice > pkg.price && (
                          <span className="text-sm text-gray-500 line-through">
                            Rp{pkg.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {pkg.features.map((feature, index) => (
                          <li key={index}>• {feature}</li>
                        ))}
                      </ul>
                      <Button size="sm" className="w-full" asChild>
                        <Link href={`/beli/${pkg.id}`}>Beli Sekarang</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

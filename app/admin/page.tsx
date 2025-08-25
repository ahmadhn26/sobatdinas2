"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, DollarSign, FileText, CheckCircle, TrendingUp, Activity, LogOut } from "lucide-react"

// Mock data for admin dashboard
const adminStats = {
  todayRevenue: 2500000,
  newUsersToday: 45,
  pendingVerifications: 12,
  totalActiveUsers: 3400,
  revenueGrowth: [
    { date: "2025-01-01", amount: 1200000 },
    { date: "2025-01-02", amount: 1800000 },
    { date: "2025-01-03", amount: 2100000 },
    { date: "2025-01-04", amount: 1900000 },
    { date: "2025-01-05", amount: 2300000 },
    { date: "2025-01-06", amount: 2800000 },
    { date: "2025-01-07", amount: 2500000 },
  ],
  userGrowth: [
    { date: "2025-01-01", users: 25 },
    { date: "2025-01-02", users: 38 },
    { date: "2025-01-03", users: 42 },
    { date: "2025-01-04", users: 35 },
    { date: "2025-01-05", users: 48 },
    { date: "2025-01-06", users: 52 },
    { date: "2025-01-07", users: 45 },
  ],
  packageSales: [
    { name: "Paket Hemat", sales: 45, percentage: 30 },
    { name: "Paket Rekomendasi", sales: 78, percentage: 52 },
    { name: "Paket Intensif", sales: 27, percentage: 18 },
  ],
  recentActivities: [
    { type: "payment", message: "Pembayaran Paket Rekomendasi - Rp 400.000", time: "5 menit lalu" },
    { type: "user", message: "User baru: siti.nurhaliza@gmail.com", time: "12 menit lalu" },
    { type: "verification", message: "Verifikasi pembayaran pending", time: "25 menit lalu" },
    { type: "payment", message: "Pembayaran Paket Intensif - Rp 850.000", time: "1 jam lalu" },
    { type: "user", message: "User baru: ahmad.fauzi@gmail.com", time: "2 jam lalu" },
  ],
}

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
    }
  }, [user, router])

  if (!user || user.role !== "admin") {
    return <div>Loading...</div>
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "users":
        router.push("/admin/pengguna")
        break
      case "questions":
        router.push("/admin/konten")
        break
      case "verification":
        router.push("/admin/penjualan")
        break
      case "reports":
        router.push("/admin/penjualan")
        break
      default:
        break
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">Sobat Dinas Admin</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Selamat datang, {user.name}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Keluar
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendapatan Hari Ini</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(adminStats.todayRevenue)}</div>
              <p className="text-xs text-muted-foreground">+12% dari kemarin</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">User Baru Hari Ini</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{adminStats.newUsersToday}</div>
              <p className="text-xs text-muted-foreground">+8% dari kemarin</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Verifikasi Tertunda</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{adminStats.pendingVerifications}</div>
              <p className="text-xs text-muted-foreground">Perlu ditindaklanjuti</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Pengguna Aktif</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{adminStats.totalActiveUsers.toLocaleString("id-ID")}</div>
              <p className="text-xs text-muted-foreground">+15% bulan ini</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Package Sales */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Penjualan Paket (7 Hari Terakhir)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {adminStats.packageSales.map((pkg, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">{pkg.name}</span>
                        <span className="text-sm text-gray-600">{pkg.sales} terjual</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${pkg.percentage}%` }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Aktivitas Terbaru
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {adminStats.recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === "payment"
                          ? "bg-green-500"
                          : activity.type === "user"
                            ? "bg-blue-500"
                            : "bg-yellow-500"
                      }`}
                    ></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Aksi Cepat</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              <Button className="h-20 flex-col space-y-2" onClick={() => handleQuickAction("users")}>
                <Users className="w-6 h-6" />
                <span className="text-sm">Kelola Pengguna</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2 bg-transparent"
                onClick={() => router.push("/admin/paket")}
              >
                <FileText className="w-6 h-6" />
                <span className="text-sm">Kelola Paket</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2 bg-transparent"
                onClick={() => router.push("/admin/sesi")}
              >
                <FileText className="w-6 h-6" />
                <span className="text-sm">Kelola Sesi</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2 bg-transparent"
                onClick={() => router.push("/admin/bank-soal")}
              >
                <FileText className="w-6 h-6" />
                <span className="text-sm">Bank Soal</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2 bg-transparent"
                onClick={() => handleQuickAction("verification")}
              >
                <CheckCircle className="w-6 h-6" />
                <span className="text-sm">Verifikasi Pembayaran</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2 bg-transparent"
                onClick={() => handleQuickAction("reports")}
              >
                <TrendingUp className="w-6 h-6" />
                <span className="text-sm">Laporan Penjualan</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

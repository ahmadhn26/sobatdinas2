"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, Play, CheckCircle, Lock, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface Package {
  id: string
  name: string
  price: number
  discount_price: number
  duration_months: number
  status: string
}

interface Session {
  id: string
  package_id: string
  name: string
  description: string
  duration_minutes: number
  question_count: number
  twk_count: number
  tiu_count: number
  tkp_count: number
  order_number: number
  status: string
}

interface UserPackage {
  id: string
  user_id: string
  package_id: string
  status: string
  expires_at: string
  created_at: string
  packages: Package
}

export default function UserPackagesPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [userPackages, setUserPackages] = useState<UserPackage[]>([])
  const [packageSessions, setPackageSessions] = useState<{ [key: string]: Session[] }>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }
    loadUserPackages()
  }, [user, router])

  const loadUserPackages = async () => {
    try {
      if (!user) return

      // For now, we'll create mock data since we don't have user package API yet
      // In real implementation, you would call: /api/user/packages
      
      // Mock data - replace with real API call
      const mockUserPackages: UserPackage[] = [
        {
          id: "1",
          user_id: user.id,
          package_id: "1",
          status: "active",
          expires_at: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
          created_at: new Date().toISOString(),
          packages: {
            id: "1",
            name: "Paket Hemat",
            price: 200000,
            discount_price: 150000,
            duration_months: 3,
            status: "active"
          }
        }
      ]
      
      setUserPackages(mockUserPackages)

      // Load sessions for each package
      const sessionsMap: { [key: string]: Session[] } = {}
      for (const userPackage of mockUserPackages) {
        try {
          const response = await fetch(`/api/admin/sessions/${userPackage.package_id}`)
          if (response.ok) {
            const sessions = await response.json()
            sessionsMap[userPackage.package_id] = sessions
          }
        } catch (error) {
          console.error("Error loading sessions for package:", userPackage.package_id, error)
        }
      }
      setPackageSessions(sessionsMap)
    } catch (error) {
      console.error("Error loading user packages:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getSessionProgress = (sessions: Session[]) => {
    // In real implementation, check user's completion status for each session
    return Math.floor(Math.random() * sessions.length) // Mock progress
  }

  if (!user) {
    return <div>Loading...</div>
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

            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali ke Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">Paket Saya</h1>
            <p className="text-gray-600">Kelola dan akses sesi tryout dalam paket yang Anda miliki</p>
          </div>

          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : userPackages.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <div className="mb-4">
                  <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Belum Ada Paket Aktif</h3>
                  <p className="text-gray-600 mb-6">
                    Anda belum memiliki paket tryout yang aktif. Pilih paket yang sesuai dengan kebutuhan Anda.
                  </p>
                  <Button asChild>
                    <Link href="/">Lihat Paket Tersedia</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-8">
              {userPackages.map((userPackage) => {
                const sessions = packageSessions[userPackage.package_id] || []
                const completedSessions = getSessionProgress(sessions)
                const progressPercentage = sessions.length > 0 ? (completedSessions / sessions.length) * 100 : 0

                return (
                  <Card key={userPackage.id} className="border-l-4 border-l-blue-500">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-xl text-blue-900">
                            {userPackage.packages.name}
                          </CardTitle>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge variant={userPackage.status === "active" ? "default" : "secondary"}>
                              {userPackage.status === "active" ? "Aktif" : "Tidak Aktif"}
                            </Badge>
                            <span className="text-sm text-gray-600">
                              Berlaku hingga: {new Date(userPackage.expires_at).toLocaleDateString("id-ID")}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">
                            {formatCurrency(userPackage.packages.discount_price || userPackage.packages.price)}
                          </div>
                          <div className="text-sm text-gray-500">
                            {userPackage.packages.duration_months} bulan
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {/* Package Progress */}
                      <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Progress Sesi</span>
                          <span className="text-sm text-gray-600">
                            {completedSessions}/{sessions.length} sesi selesai
                          </span>
                        </div>
                        <Progress value={progressPercentage} className="h-2" />
                      </div>

                      {/* Sessions Grid */}
                      {sessions.length > 0 ? (
                        <div className="space-y-4">
                          <h4 className="font-medium text-gray-900">Daftar Sesi Tryout:</h4>
                          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {sessions.map((session, index) => {
                              const isCompleted = index < completedSessions
                              const isAccessible = index <= completedSessions // Can access current and completed sessions

                              return (
                                <Card
                                  key={session.id}
                                  className={`relative ${
                                    isCompleted
                                      ? "border-green-200 bg-green-50"
                                      : isAccessible
                                      ? "border-blue-200 bg-blue-50"
                                      : "border-gray-200 bg-gray-50"
                                  }`}
                                >
                                  <CardHeader className="pb-3">
                                    <div className="flex items-center justify-between">
                                      <Badge variant="outline" className="text-xs">
                                        Sesi #{session.order_number}
                                      </Badge>
                                      {isCompleted && (
                                        <CheckCircle className="w-5 h-5 text-green-500" />
                                      )}
                                      {!isAccessible && (
                                        <Lock className="w-5 h-5 text-gray-400" />
                                      )}
                                    </div>
                                    <CardTitle className="text-sm font-medium">{session.name}</CardTitle>
                                  </CardHeader>
                                  <CardContent className="pt-0">
                                    <div className="space-y-2 text-xs text-gray-600">
                                      <div className="flex items-center justify-between">
                                        <span>Durasi:</span>
                                        <span className="flex items-center">
                                          <Clock className="w-3 h-3 mr-1" />
                                          {session.duration_minutes} menit
                                        </span>
                                      </div>
                                      <div className="flex items-center justify-between">
                                        <span>Soal:</span>
                                        <span>{session.question_count} soal</span>
                                      </div>
                                      <div className="text-xs">
                                        TWK: {session.twk_count} | TIU: {session.tiu_count} | TKP: {session.tkp_count}
                                      </div>
                                    </div>
                                    
                                    <div className="mt-4">
                                      {isAccessible ? (
                                        <Button size="sm" className="w-full" asChild>
                                          <Link href={`/sesi/${session.id}`}>
                                            <Play className="w-4 h-4 mr-2" />
                                            {isCompleted ? "Lihat Hasil" : "Mulai Sesi"}
                                          </Link>
                                        </Button>
                                      ) : (
                                        <Button size="sm" className="w-full" disabled>
                                          <Lock className="w-4 h-4 mr-2" />
                                          Terkunci
                                        </Button>
                                      )}
                                    </div>
                                  </CardContent>
                                </Card>
                              )
                            })}
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          <Lock className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                          <p>Sesi tryout belum tersedia untuk paket ini.</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
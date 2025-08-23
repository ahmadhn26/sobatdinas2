"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, FileText, Target, AlertCircle, Play, ArrowLeft } from "lucide-react"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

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
  created_at: string
}

interface Package {
  id: string
  name: string
  price: number
  discount_price: number
  duration_months: number
  status: string
}

export default function SessionDetailPage({ params }: { params: { id: string } }) {
  const { user } = useAuth()
  const router = useRouter()
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [session, setSession] = useState<Session | null>(null)
  const [package_, setPackage] = useState<Package | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sessionResult, setSessionResult] = useState<any>(null)

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }
    loadSessionData()
  }, [user, router, params.id])

  const loadSessionData = async () => {
    try {
      // Mock data for now - in real implementation, call session API
      const mockSession: Session = {
        id: params.id,
        package_id: "1",
        name: "Sesi 1 - Dasar SKD",
        description: "Sesi dasar untuk mengenal format SKD",
        duration_minutes: 100,
        question_count: 110,
        twk_count: 30,
        tiu_count: 35,
        tkp_count: 45,
        order_number: 1,
        status: "active",
        created_at: new Date().toISOString()
      }

      const mockPackage: Package = {
        id: "1",
        name: "Paket Hemat",
        price: 200000,
        discount_price: 150000,
        duration_months: 3,
        status: "active"
      }

      setSession(mockSession)
      setPackage(mockPackage)

      // In real implementation, check if user has completed this session
      // const resultResponse = await fetch(`/api/user/session-result/${params.id}`)
      // if (resultResponse.ok) {
      //   const resultData = await resultResponse.json()
      //   setSessionResult(resultData)
      // }

    } catch (error) {
      console.error("Error loading session data:", error)
      setError("Sesi tidak ditemukan atau Anda tidak memiliki akses ke sesi ini.")
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div>Loading...</div>
      </div>
    )
  }

  if (error || !session) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-600">{error || "Sesi tidak ditemukan"}</p>
            <Button className="mt-4" onClick={() => router.push("/dashboard")}>
              Kembali ke Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const isCompleted = !!sessionResult
  const attempts = isCompleted ? 1 : 0
  const maxAttempts = 1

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
        <div className="max-w-4xl mx-auto">
          {/* Session Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <h1 className="text-3xl font-bold text-blue-900">{session.name}</h1>
              {package_ && (
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">
                  {package_.name}
                </Badge>
              )}
            </div>
            <p className="text-gray-600">{session.description || "Persiapan Tryout SKD dengan sistem CAT seperti ujian sesungguhnya"}</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Session Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span>Informasi Sesi</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Durasi</div>
                        <div className="text-sm text-gray-600">{session.duration_minutes} menit</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Target className="h-5 w-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Total Soal</div>
                        <div className="text-sm text-gray-600">{session.question_count} soal</div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-3">Distribusi Soal:</h4>
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{session.twk_count}</div>
                        <div className="text-sm text-gray-600">Soal TWK</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{session.tiu_count}</div>
                        <div className="text-sm text-gray-600">Soal TIU</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{session.tkp_count}</div>
                        <div className="text-sm text-gray-600">Soal TKP</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Results if completed */}
              {isCompleted && sessionResult && (
                <Card className="border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="text-green-900">Hasil Sesi</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{sessionResult.total_score}</div>
                        <div className="text-sm text-gray-600">Total Skor</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{sessionResult.twk_score}</div>
                        <div className="text-sm text-gray-600">TWK</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{sessionResult.tiu_score}</div>
                        <div className="text-sm text-gray-600">TIU</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">{sessionResult.tkp_score}</div>
                        <div className="text-sm text-gray-600">TKP</div>
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <Badge variant={sessionResult.overall_status === "LULUS" ? "default" : "destructive"}>
                        {sessionResult.overall_status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Scoring System */}
              <Card>
                <CardHeader>
                  <CardTitle>Sistem Penilaian</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">TIU & TWK</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Jawaban Benar: +5 poin</li>
                          <li>• Jawaban Salah: 0 poin</li>
                          <li>• Tidak Dijawab: 0 poin</li>
                        </ul>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">TKP</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Skor berkisar 1-5</li>
                          <li>• Tidak ada jawaban salah</li>
                          <li>• Pilih jawaban terbaik</li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <h4 className="font-medium text-yellow-800 mb-2">Passing Grade 2025:</h4>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="text-center">
                          <div className="font-semibold text-yellow-700">TWK</div>
                          <div className="text-yellow-600">≥ 65</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-yellow-700">TIU</div>
                          <div className="text-yellow-600">≥ 80</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-yellow-700">TKP</div>
                          <div className="text-yellow-600">≥ 166</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Action Card */}
              <Card className={isCompleted ? "border-green-200 bg-green-50" : "border-blue-200 bg-blue-50"}>
                <CardHeader>
                  <CardTitle className={isCompleted ? "text-green-900" : "text-blue-900"}>
                    {isCompleted ? "Sesi Selesai" : "Mulai Sesi"}
                  </CardTitle>
                  <CardDescription>
                    {isCompleted ? "Anda sudah menyelesaikan sesi ini" : "Siap untuk mengerjakan sesi ini?"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-sm space-y-2">
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <Badge variant={isCompleted ? "default" : "secondary"}>
                        {isCompleted ? "Selesai" : "Belum Dikerjakan"}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Percobaan:</span>
                      <span>
                        {attempts}/{maxAttempts}
                      </span>
                    </div>
                  </div>

                  {!isCompleted ? (
                    <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
                      <DialogTrigger asChild>
                        <Button className="w-full" size="lg">
                          <Play className="h-4 w-4 mr-2" />
                          Mulai Ujian
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle className="flex items-center space-x-2">
                            <AlertCircle className="h-5 w-5 text-orange-500" />
                            <span>Persiapan Sebelum Ujian</span>
                          </DialogTitle>
                          <DialogDescription className="text-left space-y-2">
                            <p>Pastikan Anda sudah siap sebelum memulai:</p>
                            <ul className="list-disc list-inside space-y-1 text-sm">
                              <li>Pastikan koneksi internet stabil (gunakan Chrome di laptop/PC)</li>
                              <li>Timer berjalan tanpa pause</li>
                              <li>Jawaban otomatis tersimpan jika waktu habis</li>
                              <li>Hasil dan pembahasan tersedia di "Riwayat Sesi"</li>
                              <li>Gunakan perangkat yang sama hingga selesai</li>
                            </ul>
                          </DialogDescription>
                        </DialogHeader>
                        <DialogFooter className="flex-col sm:flex-row gap-2">
                          <Button
                            variant="outline"
                            onClick={() => setShowConfirmDialog(false)}
                            className="w-full sm:w-auto"
                          >
                            Batal
                          </Button>
                          <Button asChild className="w-full sm:w-auto">
                            <Link href={`/sesi/${params.id}/ujian`}>Mulai Sekarang</Link>
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full bg-transparent" asChild>
                        <Link href={`/sesi/${params.id}/hasil`}>Lihat Hasil</Link>
                      </Button>
                      <Button variant="outline" className="w-full bg-transparent" asChild>
                        <Link href={`/sesi/${params.id}/pembahasan`}>Lihat Pembahasan</Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Tips Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Tips Mengerjakan</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <span>Baca soal dengan teliti sebelum menjawab</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <span>Gunakan fitur "Ragu-ragu" untuk soal yang sulit</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <span>Manajemen waktu dengan baik</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <span>Periksa kembali jawaban sebelum submit</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
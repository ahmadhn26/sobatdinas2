"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, FileText, Target, AlertCircle, Play } from "lucide-react"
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

interface TryoutData {
  id: string
  name: string
  description: string
  package: string
  duration: number
  totalQuestions: number
  twkQuestions: number
  tiuQuestions: number
  tkpQuestions: number
  isCompleted: boolean
  attempts: number
  maxAttempts: number
  packageFeatures?: string[]
}

export default function TryoutDetailPage({ params }: { params: { id: string } }) {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [tryoutData, setTryoutData] = useState<TryoutData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTryoutData = async () => {
      try {
        const response = await fetch(`/api/tryout/${params.id}`)
        if (!response.ok) {
          throw new Error('Tryout tidak ditemukan')
        }
        const data = await response.json()
        setTryoutData(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
      } finally {
        setLoading(false)
      }
    }

    fetchTryoutData()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data tryout...</p>
        </div>
      </div>
    )
  }

  if (error || !tryoutData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">{error || 'Tryout tidak ditemukan'}</div>
          <Button asChild>
            <Link href="/dashboard">Kembali ke Dashboard</Link>
          </Button>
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

            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard">Kembali ke Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Tryout Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <h1 className="text-3xl font-bold text-blue-900">{tryoutData.name}</h1>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">
                {tryoutData.package}
              </Badge>
            </div>
            <p className="text-gray-600">{tryoutData.description || "Persiapan Tryout SKD dengan sistem CAT seperti ujian sesungguhnya"}</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tryout Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span>Informasi Tryout</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Durasi</div>
                        <div className="text-sm text-gray-600">{tryoutData.duration} menit</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Target className="h-5 w-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Total Soal</div>
                        <div className="text-sm text-gray-600">{tryoutData.totalQuestions} soal</div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-3">Distribusi Soal:</h4>
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{tryoutData.twkQuestions}</div>
                        <div className="text-sm text-gray-600">Soal TWK</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{tryoutData.tiuQuestions}</div>
                        <div className="text-sm text-gray-600">Soal TIU</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{tryoutData.tkpQuestions}</div>
                        <div className="text-sm text-gray-600">Soal TKP</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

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
              <Card className="border-blue-200 bg-blue-50">
                <CardHeader>
                  <CardTitle className="text-blue-900">Mulai Tryout</CardTitle>
                  <CardDescription>
                    {tryoutData.isCompleted ? "Anda sudah menyelesaikan tryout ini" : "Siap untuk mengerjakan tryout?"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-sm space-y-2">
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <Badge variant={tryoutData.isCompleted ? "default" : "secondary"}>
                        {tryoutData.isCompleted ? "Selesai" : "Belum Dikerjakan"}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Percobaan:</span>
                      <span>
                        {tryoutData.attempts}/{tryoutData.maxAttempts}
                      </span>
                    </div>
                  </div>

                  {!tryoutData.isCompleted ? (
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
                              <li>Hasil dan pembahasan tersedia di "Riwayat Tryout"</li>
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
                            <Link href={`/tryout/${params.id}/ujian`}>Mulai Sekarang</Link>
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <Button variant="outline" className="w-full bg-transparent" asChild>
                      <Link href={`/hasil/${params.id}`}>Lihat Hasil</Link>
                    </Button>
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

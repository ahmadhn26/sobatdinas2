"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, FileText, Target, Play, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface TryoutSession {
  id: string
  name: string
  description: string
  package: string
  packageId: string
  duration: number
  totalQuestions: number
  twkQuestions: number
  tiuQuestions: number
  tkpQuestions: number
  isCompleted: boolean
  attempts: number
  lastCompleted: string | null
  maxAttempts: number
  createdAt: string
}

interface PackageInfo {
  id: string
  name: string
  features: string[]
  price: number
  discountPrice: number
}

export default function PackageTryoutPage({ params }: { params: { id: string } }) {
  const [sessions, setSessions] = useState<TryoutSession[]>([])
  const [packageInfo, setPackageInfo] = useState<PackageInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch tryout sessions for this package
        const sessionsResponse = await fetch(`/api/tryout/sessions?packageId=${params.id}&userId=1`)
        if (!sessionsResponse.ok) {
          throw new Error('Gagal mengambil data tryout sessions')
        }
        const sessionsData = await sessionsResponse.json()
        setSessions(sessionsData.sessions || [])

        // Get package info from first session or fetch separately
        if (sessionsData.sessions && sessionsData.sessions.length > 0) {
          setPackageInfo({
            id: params.id,
            name: sessionsData.sessions[0].package,
            features: sessionsData.sessions[0].packageFeatures || [],
            price: sessionsData.sessions[0].price || 0,
            discountPrice: sessionsData.sessions[0].discountPrice || 0
          })
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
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

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">{error}</div>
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
                <Link href="/dashboard">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Kembali ke Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Package Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <h1 className="text-3xl font-bold text-blue-900">
                {packageInfo?.name || "Paket Tryout"}
              </h1>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                {sessions.length} Sesi Tryout
              </Badge>
            </div>
            <p className="text-gray-600">
              Pilih sesi tryout yang ingin Anda kerjakan. Setiap sesi memiliki soal-soal yang berbeda.
            </p>
          </div>

          {/* Package Features */}
          {packageInfo && packageInfo.features.length > 0 && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Fitur Paket</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2 md:grid-cols-2">
                  {packageInfo.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tryout Sessions Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sessions.map((session) => (
              <Card key={session.id} className={`relative ${session.isCompleted ? 'bg-green-50 border-green-200' : ''}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{session.name}</CardTitle>
                      <CardDescription className="text-sm">
                        {session.description || "Simulasi ujian SKD dengan soal-soal terbaru"}
                      </CardDescription>
                    </div>
                    {session.isCompleted && (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Session Info */}
                  <div className="grid gap-2 text-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span>Durasi</span>
                      </div>
                      <span className="font-medium">{session.duration} menit</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-gray-400" />
                        <span>Total Soal</span>
                      </div>
                      <span className="font-medium">{session.totalQuestions} soal</span>
                    </div>
                  </div>

                  {/* Question Distribution */}
                  <div className="border-t pt-3">
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2 bg-blue-50 rounded">
                        <div className="font-bold text-blue-600">{session.twkQuestions}</div>
                        <div className="text-gray-600">TWK</div>
                      </div>
                      <div className="p-2 bg-green-50 rounded">
                        <div className="font-bold text-green-600">{session.tiuQuestions}</div>
                        <div className="text-gray-600">TIU</div>
                      </div>
                      <div className="p-2 bg-purple-50 rounded">
                        <div className="font-bold text-purple-600">{session.tkpQuestions}</div>
                        <div className="text-gray-600">TKP</div>
                      </div>
                    </div>
                  </div>

                  {/* Status and Action */}
                  <div className="border-t pt-3 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Status:</span>
                      <Badge variant={session.isCompleted ? "default" : "secondary"}>
                        {session.isCompleted ? "Selesai" : "Belum Dikerjakan"}
                      </Badge>
                    </div>
                    
                    {session.isCompleted ? (
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full" size="sm" asChild>
                          <Link href={`/tryout/${session.id}/hasil`}>Lihat Hasil</Link>
                        </Button>
                        <Button variant="ghost" className="w-full" size="sm" asChild>
                          <Link href={`/tryout/${session.id}/pembahasan`}>Lihat Pembahasan</Link>
                        </Button>
                      </div>
                    ) : (
                      <Button className="w-full" size="sm" asChild>
                        <Link href={`/tryout/${session.id}`}>
                          <Play className="h-4 w-4 mr-2" />
                          Mulai Tryout
                        </Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {sessions.length === 0 && (
            <div className="text-center py-12">
              <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Belum Ada Sesi Tryout</h3>
              <p className="text-gray-600 mb-4">
                Sesi tryout untuk paket ini belum tersedia atau sedang dalam proses persiapan.
              </p>
              <Button asChild>
                <Link href="/dashboard">Kembali ke Dashboard</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
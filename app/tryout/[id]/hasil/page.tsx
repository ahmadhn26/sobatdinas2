"use client"

import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useEffect, useState } from "react"
import { db } from "@/lib/database"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Trophy, Users, FileText, BarChart3, ArrowLeft } from "lucide-react"

export default function ExamResultPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const tryoutId = params.id as string

  const [examResult, setExamResult] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) {
      router.push(`/login?redirect=/tryout/${tryoutId}/hasil`)
      return
    }

    const fetchExamResult = async () => {
      try {
        const { data, error } = await db.getTryoutResult(user.id, tryoutId)
        if (error) throw error
        setExamResult(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchExamResult()
  }, [user, router, tryoutId])

  if (!user || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p>{loading ? "Loading exam result..." : "Redirecting to login..."}</p>
        </div>
      </div>
    )
  }

  if (error || !examResult) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error: {error || "Hasil tryout tidak ditemukan"}</p>
          <Button onClick={() => router.push("/dashboard")} className="mt-4">
            Kembali ke Dashboard
          </Button>
        </div>
      </div>
    )
  }

  const getScoreColor = (status: string) => {
    return status === "LULUS" ? "text-green-600" : "text-red-600"
  }

  const getStatusBadge = (status: string) => {
    return status === "LULUS" ? (
      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
        <CheckCircle className="w-4 h-4 mr-1" />
        LULUS
      </Badge>
    ) : (
      <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
        <XCircle className="w-4 h-4 mr-1" />
        TIDAK LULUS
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => router.push("/dashboard")}
            className="inline-flex items-center text-blue-600 hover:text-blue-700 border-blue-200 hover:bg-blue-50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Dashboard
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Hasil Tryout SKD
          </h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">{examResult.name}</h2>
          <p className="text-gray-600">
            Selesai pada{" "}
            {new Date(examResult.completedAt).toLocaleDateString("id-ID", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        {/* Total Score */}
        <Card className="mb-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="pt-8 pb-8">
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center w-40 h-40 mb-6">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg"></div>
                <div className="relative bg-white rounded-full w-36 h-36 flex items-center justify-center shadow-inner">
                  <span className="text-4xl font-bold text-gray-900">{examResult.totalScore}</span>
                </div>
              </div>
              <div className="mb-4">{getStatusBadge(examResult.status)}</div>
              <p className="text-gray-600 text-lg">
                Passing Grade: <span className="font-semibold">{examResult.passingGrade}</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Score Breakdown */}
        <Card className="mb-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center text-xl">
              <BarChart3 className="w-6 h-6 mr-2" />
              Rincian Skor per Materi
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-100">
                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Materi</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Passing Grade</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Skor Kamu</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-medium">TWK (Tes Wawasan Kebangsaan)</td>
                    <td className="text-center py-4 px-4 text-gray-600">{examResult.scores.twk.passingGrade}</td>
                    <td
                      className={`text-center py-4 px-4 font-bold text-xl ${getScoreColor(examResult.scores.twk.status)}`}
                    >
                      {examResult.scores.twk.score}
                    </td>
                    <td className="text-center py-4 px-4">{getStatusBadge(examResult.scores.twk.status)}</td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-medium">TIU (Tes Intelegensi Umum)</td>
                    <td className="text-center py-4 px-4 text-gray-600">{examResult.scores.tiu.passingGrade}</td>
                    <td
                      className={`text-center py-4 px-4 font-bold text-xl ${getScoreColor(examResult.scores.tiu.status)}`}
                    >
                      {examResult.scores.tiu.score}
                    </td>
                    <td className="text-center py-4 px-4">{getStatusBadge(examResult.scores.tiu.status)}</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-medium">TKP (Tes Karakteristik Pribadi)</td>
                    <td className="text-center py-4 px-4 text-gray-600">{examResult.scores.tkp.passingGrade}</td>
                    <td
                      className={`text-center py-4 px-4 font-bold text-xl ${getScoreColor(examResult.scores.tkp.status)}`}
                    >
                      {examResult.scores.tkp.score}
                    </td>
                    <td className="text-center py-4 px-4">{getStatusBadge(examResult.scores.tkp.status)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Performance Summary */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-t-lg">
              <CardTitle className="flex items-center">
                <Trophy className="w-5 h-5 mr-2" />
                Peringkat Kamu
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">#{examResult.rank}</div>
                <p className="text-gray-600">dari {examResult.totalParticipants.toLocaleString("id-ID")} peserta</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-t-lg">
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Persentil
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">
                  {Math.round((1 - examResult.rank / examResult.totalParticipants) * 100)}%
                </div>
                <p className="text-gray-600">Lebih baik dari peserta lain</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => router.push(`/tryout/${tryoutId}/pembahasan`)}
            className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
            size="lg"
          >
            <FileText className="w-5 h-5 mr-2" />
            Lihat Pembahasan Lengkap
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push(`/dashboard/leaderboard?tryout=${tryoutId}`)}
            className="border-2 border-blue-200 hover:bg-blue-50"
            size="lg"
          >
            <Trophy className="w-5 h-5 mr-2" />
            Lihat Peringkat
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push("/dashboard")}
            className="border-2 border-gray-200 hover:bg-gray-50"
            size="lg"
          >
            Kembali ke Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}

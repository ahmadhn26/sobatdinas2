"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trophy, Medal, Award, Crown } from "lucide-react"
import Link from "next/link"

// Sample leaderboard data
const leaderboardData = [
  { rank: 1, name: "Ahmad R.", tiu: 140, twk: 100, tkp: 280, total: 520, isCurrentUser: false },
  { rank: 2, name: "Siti N.", tiu: 135, twk: 95, tkp: 275, total: 505, isCurrentUser: false },
  { rank: 3, name: "Budi S.", tiu: 130, twk: 90, tkp: 270, total: 490, isCurrentUser: false },
  { rank: 4, name: "Rina P.", tiu: 125, twk: 95, tkp: 265, total: 485, isCurrentUser: false },
  { rank: 5, name: "Dedi K.", tiu: 120, twk: 85, tkp: 275, total: 480, isCurrentUser: false },
  // ... more entries
  { rank: 52, name: "Andre S.", tiu: 120, twk: 90, tkp: 255, total: 465, isCurrentUser: true },
  // ... more entries
  { rank: 100, name: "Maya L.", tiu: 95, twk: 80, tkp: 240, total: 415, isCurrentUser: false },
]

const tryoutOptions = [
  { value: "tryout-1", label: "Tryout SKD #1" },
  { value: "tryout-2", label: "Tryout SKD #2" },
  { value: "tryout-3", label: "Tryout SKD #3" },
  { value: "tryout-4", label: "Tryout SKD #4" },
  { value: "tryout-5", label: "Tryout SKD #5" },
]

export default function LeaderboardPage() {
  const [selectedTryout, setSelectedTryout] = useState("tryout-5")

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-yellow-500" />
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />
    if (rank === 3) return <Award className="h-5 w-5 text-amber-600" />
    return <Trophy className="h-4 w-4 text-gray-400" />
  }

  const getRankBadgeColor = (rank: number) => {
    if (rank <= 3) return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white"
    if (rank <= 10) return "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
    if (rank <= 50) return "bg-gradient-to-r from-green-500 to-green-600 text-white"
    return "bg-gray-100 text-gray-700"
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
              <Link href="/dashboard" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Dashboard
              </Link>
              <Link href="/dashboard/beli-paket" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Beli Paket Tryout
              </Link>
              <Link href="/dashboard/riwayat" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Riwayat Tryout
              </Link>
              <Link href="/dashboard/leaderboard" className="text-sm font-medium text-blue-600">
                Leaderboard
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard">Kembali ke Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">Peringkat Nasional Sobat Dinas</h1>
          <p className="text-gray-600">Lihat posisi Anda dibandingkan dengan pejuang CASN lainnya</p>
        </div>

        {/* Filter Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Filter Peringkat</CardTitle>
            <CardDescription>Pilih tryout untuk melihat peringkat spesifik</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <div className="flex-1 max-w-xs">
                <Select value={selectedTryout} onValueChange={setSelectedTryout}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Tryout" />
                  </SelectTrigger>
                  <SelectContent>
                    {tryoutOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="text-sm text-gray-600">
                Total Peserta: <span className="font-semibold text-blue-600">3.400</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top 3 Podium */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          {leaderboardData.slice(0, 3).map((participant, index) => (
            <Card key={participant.rank} className={`text-center ${index === 0 ? "ring-2 ring-yellow-400" : ""}`}>
              <CardHeader className="pb-4">
                <div className="flex justify-center mb-2">{getRankIcon(participant.rank)}</div>
                <CardTitle className="text-lg">{participant.name}</CardTitle>
                <div
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${getRankBadgeColor(participant.rank)}`}
                >
                  Peringkat #{participant.rank}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600 mb-2">{participant.total}</div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <div className="text-gray-500">TIU</div>
                    <div className="font-semibold">{participant.tiu}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">TWK</div>
                    <div className="font-semibold">{participant.twk}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">TKP</div>
                    <div className="font-semibold">{participant.tkp}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Full Leaderboard Table */}
        <Card>
          <CardHeader>
            <CardTitle>Peringkat Lengkap</CardTitle>
            <CardDescription>
              Daftar lengkap peringkat peserta tryout {tryoutOptions.find((t) => t.value === selectedTryout)?.label}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-center">Peringkat</TableHead>
                    <TableHead>Nama</TableHead>
                    <TableHead className="text-center">Skor TIU</TableHead>
                    <TableHead className="text-center">Skor TWK</TableHead>
                    <TableHead className="text-center">Skor TKP</TableHead>
                    <TableHead className="text-center">Total Skor</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaderboardData.map((participant) => (
                    <TableRow
                      key={participant.rank}
                      className={participant.isCurrentUser ? "bg-blue-50 border-blue-200" : ""}
                    >
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center space-x-2">
                          {participant.rank <= 3 && getRankIcon(participant.rank)}
                          <span className={`font-semibold ${participant.isCurrentUser ? "text-blue-600" : ""}`}>
                            #{participant.rank}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className={`font-medium ${participant.isCurrentUser ? "text-blue-600" : ""}`}>
                            {participant.name}
                          </span>
                          {participant.isCurrentUser && (
                            <Badge variant="outline" className="text-xs bg-blue-100 text-blue-700 border-blue-300">
                              Anda
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={
                            participant.tiu >= 80 ? "text-green-600 font-semibold" : "text-red-600 font-semibold"
                          }
                        >
                          {participant.tiu}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={
                            participant.twk >= 65 ? "text-green-600 font-semibold" : "text-red-600 font-semibold"
                          }
                        >
                          {participant.twk}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={
                            participant.tkp >= 166 ? "text-green-600 font-semibold" : "text-red-600 font-semibold"
                          }
                        >
                          {participant.tkp}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className={`font-bold text-lg ${participant.isCurrentUser ? "text-blue-600" : ""}`}>
                          {participant.total}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Your Performance Summary */}
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Performa Anda</CardTitle>
            <CardDescription>Ringkasan posisi Anda di tryout ini</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">#52</div>
                <div className="text-sm text-gray-600">Peringkat Anda</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">465</div>
                <div className="text-sm text-gray-600">Total Skor</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">98.5%</div>
                <div className="text-sm text-gray-600">Persentil</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">+45</div>
                <div className="text-sm text-gray-600">Di atas rata-rata</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

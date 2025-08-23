"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { CheckCircle, XCircle, Eye, Search, Download, Edit, UserCheck, UserX, FileText } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { Label } from "@/components/ui/label"

export default function PenjualanPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("verifikasi")
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [metodeFilter, setMetodeFilter] = useState("all")
  const [editingUser, setEditingUser] = useState<any>(null)
  const [isProcessing, setIsProcessing] = useState<string | null>(null)

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
      return
    }

    fetchTransactions()
  }, [user, router])

  const fetchTransactions = async () => {
    try {
      const response = await fetch("/api/admin/transactions")
      const data = await response.json()
      setTransactions(data)
    } catch (error) {
      console.error("Failed to fetch transactions:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifikasi = async (transactionId: string, status: "approved" | "rejected") => {
    setIsProcessing(transactionId)

    try {
      await fetch("/api/admin/transactions", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: transactionId, status }),
      })

      fetchTransactions() // Refresh data
    } catch (error) {
      console.error("Failed to update transaction:", error)
    } finally {
      setIsProcessing(null)
    }
  }

  const handleEditUser = (user: any) => {
    setEditingUser(user)
  }

  const handleSaveUser = () => {
    toast({
      title: "Data Pengguna Diperbarui",
      description: "Informasi pengguna berhasil diperbarui.",
    })
    setEditingUser(null)
  }

  const handleResetPassword = (userId: number) => {
    toast({
      title: "Password Direset",
      description: "Password baru telah dikirim ke email pengguna.",
    })
  }

  const handleBlockUser = (userId: number, action: "block" | "unblock") => {
    toast({
      title: action === "block" ? "Pengguna Diblokir" : "Pengguna Diaktifkan",
      description: action === "block" ? "Pengguna berhasil diblokir." : "Pengguna berhasil diaktifkan kembali.",
    })
  }

  // Filter functions
  const filteredTransaksi = Array.isArray(transactions) ? transactions.filter((transaksi: any) => {
    const matchesSearch =
      (transaksi.user_name && transaksi.user_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (transaksi.id && transaksi.id.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesStatus = statusFilter === "all" || transaksi.status.toLowerCase() === statusFilter
    const matchesMetode = metodeFilter === "all" || (transaksi.payment_method && transaksi.payment_method.toLowerCase().includes(metodeFilter))
    return matchesSearch && matchesStatus && matchesMetode
  }) : []

  const pendingTransactions = Array.isArray(transactions) ? transactions.filter((t: any) => t.status === "pending") : []
  const completedTransactions = Array.isArray(transactions) ? transactions.filter((t: any) => t.status === "approved") : []
  const rejectedTransactions = Array.isArray(transactions) ? transactions.filter((t: any) => t.status === "rejected") : []

  const pengguna = [
    {
      id: 1,
      nama: "Ahmad Rizki",
      email: "ahmad@email.com",
      tanggalDaftar: "2025-01-10",
      paketAktif: "Paket Rekomendasi",
      status: "Aktif",
      tryoutSelesai: 8,
      skorTertinggi: 465,
    },
    {
      id: 2,
      nama: "Siti Nurhaliza",
      email: "siti@email.com",
      tanggalDaftar: "2025-01-09",
      paketAktif: "Paket Hemat",
      status: "Aktif",
      tryoutSelesai: 3,
      skorTertinggi: 420,
    },
    {
      id: 3,
      nama: "Budi Santoso",
      email: "budi@email.com",
      tanggalDaftar: "2025-01-08",
      paketAktif: "-",
      status: "Tidak Aktif",
      tryoutSelesai: 0,
      skorTertinggi: 0,
    },
  ]

  const laporanPenjualan = [
    {
      id: "RPT001",
      periode: "Januari 2025",
      totalTransaksi: 245,
      totalPendapatan: 98500000,
      paketTerlaris: "Paket Rekomendasi",
      pertumbuhan: "+15.2%",
      status: "Completed",
    },
    {
      id: "RPT002",
      periode: "Desember 2024",
      totalTransaksi: 213,
      totalPendapatan: 85200000,
      paketTerlaris: "Paket Hemat",
      pertumbuhan: "+8.7%",
      status: "Completed",
    },
    {
      id: "RPT003",
      periode: "November 2024",
      totalTransaksi: 189,
      totalPendapatan: 76800000,
      paketTerlaris: "Paket Rekomendasi",
      pertumbuhan: "+12.3%",
      status: "Completed",
    },
  ]

  if (!user || user.role !== "admin") {
    return <div>Loading...</div>
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div>Loading transactions...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="container mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Manajemen Penjualan
          </h1>
          <p className="text-gray-600 text-lg">Kelola verifikasi pembayaran dan data pengguna dengan efisien</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white shadow-sm border">
            <TabsTrigger
              value="verifikasi"
              className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white"
            >
              Verifikasi Pembayaran
            </TabsTrigger>
            <TabsTrigger value="riwayat" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              Riwayat Transaksi
            </TabsTrigger>
            <TabsTrigger value="pengguna" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              Manajemen Pengguna
            </TabsTrigger>
            <TabsTrigger value="laporan" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              Laporan Penjualan
            </TabsTrigger>
          </TabsList>

          {/* Verifikasi Pembayaran Tab */}
          <TabsContent value="verifikasi" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-t-lg">
                <CardTitle className="text-2xl">Verifikasi Pembayaran</CardTitle>
                <CardDescription className="text-emerald-100">
                  Verifikasi pembayaran yang masuk dari pengguna ({pendingTransactions.length} pending)
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-b-2 border-gray-100">
                        <TableHead className="font-semibold text-gray-700">ID Transaksi</TableHead>
                        <TableHead className="font-semibold text-gray-700">Nama User</TableHead>
                        <TableHead className="font-semibold text-gray-700">Paket</TableHead>
                        <TableHead className="font-semibold text-gray-700">Jumlah</TableHead>
                        <TableHead className="font-semibold text-gray-700">Tanggal</TableHead>
                        <TableHead className="font-semibold text-gray-700">Metode</TableHead>
                        <TableHead className="font-semibold text-gray-700">Bukti</TableHead>
                        <TableHead className="font-semibold text-gray-700">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingTransactions.map((transaksi: any) => (
                        <TableRow key={transaksi.id} className="hover:bg-emerald-50/50 transition-colors">
                          <TableCell className="font-medium font-mono">{transaksi.id}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{transaksi.nama}</div>
                              <div className="text-sm text-gray-500">{transaksi.email}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                              {transaksi.paket}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-semibold text-green-600">
                            Rp {transaksi.jumlah.toLocaleString("id-ID")}
                          </TableCell>
                          <TableCell>{transaksi.tanggal}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                              {transaksi.metode}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="hover:bg-blue-50 hover:border-blue-300 bg-transparent"
                                >
                                  <Eye className="w-4 h-4 mr-1" />
                                  Lihat
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Bukti Transfer - {transaksi.id}</DialogTitle>
                                  <DialogDescription>
                                    Bukti pembayaran dari {transaksi.nama} - {transaksi.paket}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="flex justify-center p-4 bg-gray-50 rounded-lg">
                                  <img
                                    src={transaksi.bukti || "/placeholder.svg"}
                                    alt="Bukti Transfer"
                                    className="max-w-full h-auto rounded-lg shadow-md"
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <span className="font-medium text-gray-700">Jumlah:</span>
                                    <span className="ml-2 font-medium text-green-600">
                                      Rp {transaksi.jumlah.toLocaleString("id-ID")}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="font-medium text-gray-700">Tanggal:</span>
                                    <span className="ml-2">{transaksi.tanggal}</span>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                onClick={() => handleVerifikasi(transaksi.id, "approved")}
                                disabled={isProcessing === transaksi.id}
                                className="bg-green-600 hover:bg-green-700 text-white"
                              >
                                {isProcessing === transaksi.id ? (
                                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                )}
                                Verifikasi
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    disabled={isProcessing === transaksi.id}
                                    className="bg-red-600 hover:bg-red-700"
                                  >
                                    <XCircle className="w-4 h-4 mr-1" />
                                    Tolak
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Tolak Pembayaran</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Apakah Anda yakin ingin menolak pembayaran dari {transaksi.nama}? Pengguna akan
                                      diberitahu melalui email.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Batal</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleVerifikasi(transaksi.id, "rejected")}
                                      className="bg-red-600 hover:bg-red-700"
                                    >
                                      Tolak Pembayaran
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Riwayat Transaksi Tab */}
          <TabsContent value="riwayat" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-2xl">Riwayat Transaksi</CardTitle>
                    <CardDescription className="text-blue-100">
                      Semua transaksi yang telah diproses ({transactions.length} total)
                    </CardDescription>
                  </div>
                  <Button className="bg-white text-blue-600 hover:bg-blue-50">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Cari transaksi atau nama..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua</SelectItem>
                      <SelectItem value="approved">Berhasil</SelectItem>
                      <SelectItem value="rejected">Gagal</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={metodeFilter} onValueChange={setMetodeFilter}>
                    <SelectTrigger className="w-full sm:w-40">
                      <SelectValue placeholder="Metode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua</SelectItem>
                      <SelectItem value="transfer">Transfer Bank</SelectItem>
                      <SelectItem value="wallet">E-Wallet</SelectItem>
                      <SelectItem value="credit">Kartu Kredit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-b-2 border-gray-100">
                        <TableHead className="font-semibold text-gray-700">ID</TableHead>
                        <TableHead className="font-semibold text-gray-700">Nama</TableHead>
                        <TableHead className="font-semibold text-gray-700">Paket</TableHead>
                        <TableHead className="font-semibold text-gray-700">Tanggal</TableHead>
                        <TableHead className="font-semibold text-gray-700">Jumlah</TableHead>
                        <TableHead className="font-semibold text-gray-700">Status</TableHead>
                        <TableHead className="font-semibold text-gray-700">Metode</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTransaksi.map((transaksi: any) => (
                        <TableRow key={transaksi.id} className="hover:bg-blue-50/50 transition-colors">
                          <TableCell className="font-medium font-mono">{transaksi.id}</TableCell>
                          <TableCell className="font-medium">{transaksi.nama}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                              {transaksi.paket}
                            </Badge>
                          </TableCell>
                          <TableCell>{transaksi.tanggal}</TableCell>
                          <TableCell className="font-semibold text-green-600">
                            Rp {transaksi.jumlah.toLocaleString("id-ID")}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                transaksi.status === "approved"
                                  ? "default"
                                  : transaksi.status === "rejected"
                                    ? "destructive"
                                    : "secondary"
                              }
                              className={
                                transaksi.status === "approved"
                                  ? "bg-green-100 text-green-800 border-green-200"
                                  : transaksi.status === "rejected"
                                    ? "bg-red-100 text-red-800 border-red-200"
                                    : "bg-gray-100 text-gray-800 border-gray-200"
                              }
                            >
                              {transaksi.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{transaksi.metode}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Manajemen Pengguna Tab */}
          <TabsContent value="pengguna" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-t-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-2xl">Manajemen Pengguna</CardTitle>
                    <CardDescription className="text-purple-100">
                      Kelola data pengguna terdaftar ({pengguna.length} pengguna)
                    </CardDescription>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-purple-400" />
                    <Input
                      placeholder="Cari pengguna..."
                      className="pl-10 w-64 bg-white/90 border-purple-200"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-b-2 border-gray-100">
                        <TableHead className="font-semibold text-gray-700">Nama</TableHead>
                        <TableHead className="font-semibold text-gray-700">Email</TableHead>
                        <TableHead className="font-semibold text-gray-700">Tanggal Daftar</TableHead>
                        <TableHead className="font-semibold text-gray-700">Paket Aktif</TableHead>
                        <TableHead className="font-semibold text-gray-700">Progress</TableHead>
                        <TableHead className="font-semibold text-gray-700">Status</TableHead>
                        <TableHead className="font-semibold text-gray-700">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pengguna.map((user) => (
                        <TableRow key={user.id} className="hover:bg-purple-50/50 transition-colors">
                          <TableCell className="font-medium">{user.nama}</TableCell>
                          <TableCell className="text-gray-600">{user.email}</TableCell>
                          <TableCell>{user.tanggalDaftar}</TableCell>
                          <TableCell>
                            {user.paketAktif !== "-" ? (
                              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                {user.paketAktif}
                              </Badge>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="text-sm">
                                <span className="font-medium">{user.tryoutSelesai}</span> tryout selesai
                              </div>
                              {user.skorTertinggi > 0 && (
                                <div className="text-sm text-green-600 font-medium">
                                  Skor tertinggi: {user.skorTertinggi}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={user.status === "Aktif" ? "default" : "secondary"}
                              className={user.status === "Aktif" ? "bg-green-100 text-green-800 border-green-200" : ""}
                            >
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEditUser(user)}
                                className="hover:bg-purple-50 hover:border-purple-300"
                              >
                                <Edit className="w-4 h-4 mr-1" />
                                Detail
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleResetPassword(user.id)}
                                className="hover:bg-blue-50 hover:border-blue-300"
                              >
                                Reset Password
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleBlockUser(user.id, user.status === "Aktif" ? "block" : "unblock")}
                                className={
                                  user.status === "Aktif"
                                    ? "hover:bg-red-50 hover:border-red-300"
                                    : "hover:bg-green-50 hover:border-green-300"
                                }
                              >
                                {user.status === "Aktif" ? (
                                  <>
                                    <UserX className="w-4 h-4 mr-1" />
                                    Blokir
                                  </>
                                ) : (
                                  <>
                                    <UserCheck className="w-4 h-4 mr-1" />
                                    Aktifkan
                                  </>
                                )}
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Edit User Dialog */}
            <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Detail Pengguna</DialogTitle>
                  <DialogDescription>Informasi lengkap pengguna {editingUser?.nama}</DialogDescription>
                </DialogHeader>
                {editingUser && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Nama Lengkap</Label>
                        <Input defaultValue={editingUser.nama} />
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Email</Label>
                        <Input defaultValue={editingUser.email} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Tanggal Daftar</Label>
                        <Input defaultValue={editingUser.tanggalDaftar} disabled />
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Status</Label>
                        <Select defaultValue={editingUser.status}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Aktif">Aktif</SelectItem>
                            <SelectItem value="Tidak Aktif">Tidak Aktif</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-700 mb-2">Statistik</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Tryout Selesai:</span>
                          <span className="ml-2 font-medium">{editingUser.tryoutSelesai}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Skor Tertinggi:</span>
                          <span className="ml-2 font-medium text-green-600">{editingUser.skorTertinggi}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <DialogFooter>
                  <Button variant="outline" onClick={() => setEditingUser(null)}>
                    Batal
                  </Button>
                  <Button onClick={handleSaveUser} className="bg-purple-600 hover:bg-purple-700">
                    Simpan Perubahan
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Laporan Penjualan Tab */}
          <TabsContent value="laporan" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-t-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-2xl">Laporan Penjualan</CardTitle>
                    <CardDescription className="text-purple-100">
                      Analisis penjualan dan performa bisnis
                    </CardDescription>
                  </div>
                  <Button className="bg-white text-purple-600 hover:bg-purple-50">
                    <FileText className="w-4 h-4 mr-2" />
                    Export Laporan
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-b-2 border-gray-100">
                        <TableHead className="font-semibold text-gray-700">Periode</TableHead>
                        <TableHead className="font-semibold text-gray-700">Total Transaksi</TableHead>
                        <TableHead className="font-semibold text-gray-700">Total Pendapatan</TableHead>
                        <TableHead className="font-semibold text-gray-700">Paket Terlaris</TableHead>
                        <TableHead className="font-semibold text-gray-700">Pertumbuhan</TableHead>
                        <TableHead className="font-semibold text-gray-700">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {laporanPenjualan.map((laporan) => (
                        <TableRow key={laporan.id} className="hover:bg-purple-50/50 transition-colors">
                          <TableCell className="font-medium">{laporan.periode}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                              {laporan.totalTransaksi} transaksi
                            </Badge>
                          </TableCell>
                          <TableCell className="font-semibold text-green-600">
                            Rp {laporan.totalPendapatan.toLocaleString("id-ID")}
                          </TableCell>
                          <TableCell>{laporan.paketTerlaris}</TableCell>
                          <TableCell>
                            <Badge className="bg-green-100 text-green-800 border-green-200">
                              {laporan.pertumbuhan}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-gray-100 text-gray-800 border-gray-200">{laporan.status}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

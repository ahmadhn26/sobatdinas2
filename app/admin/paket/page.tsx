"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Edit, Eye, Settings, Trash2, ArrowLeft, FileText } from "lucide-react"
import Link from "next/link"

interface Package {
  id: string
  name: string
  price: number
  discount_price: number
  features: string[]
  session_count: number
  duration_months: number
  status: "active" | "inactive"
  created_at: string
  sessions_count?: number
}

interface Session {
  id: string
  name: string
  description: string
  duration_minutes: number
  question_count: number
  twk_count: number
  tiu_count: number
  tkp_count: number
  order_number: number
  status: "active" | "inactive"
  created_at: string
}

export default function AdminPackagesPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [packages, setPackages] = useState<Package[]>([])
  const [availableSessions, setAvailableSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingPackage, setEditingPackage] = useState<Package | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    price: 0,
    discount_price: 0,
    session_count: 0,
    duration_months: 3,
    features: [] as string[],
    status: "active" as "active" | "inactive",
    selected_sessions: [] as string[],
  })

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
      return
    }
    loadData()
  }, [user, router])

  const loadData = async () => {
    try {
      const [packagesResponse, sessionsResponse] = await Promise.all([
        fetch("/api/admin/packages"),
        fetch("/api/admin/sessions")
      ])
      
      const packagesData = await packagesResponse.json()
      const sessionsData = await sessionsResponse.json()
      
      setPackages(packagesData || [])
      setAvailableSessions(sessionsData || [])
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingPackage ? "/api/admin/packages" : "/api/admin/packages"
      const method = editingPackage ? "PUT" : "POST"
      const payload = editingPackage 
        ? { ...formData, id: editingPackage.id }
        : formData

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        await loadData()
        resetForm()
      } else {
        const errorData = await response.json()
        console.error("Error response:", errorData)
        alert("Gagal menyimpan paket: " + (errorData.error || "Unknown error"))
      }
    } catch (error) {
      console.error("Error saving package:", error)
      alert("Gagal menyimpan paket: " + error)
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      price: 0,
      discount_price: 0,
      session_count: 0,
      duration_months: 3,
      features: [] as string[],
      status: "active",
      selected_sessions: [],
    })
    setEditingPackage(null)
    setIsCreateDialogOpen(false)
  }

  const handleEdit = async (pkg: Package) => {
    try {
      // Load sessions for this package
      const sessionsResponse = await fetch(`/api/admin/packages/${pkg.id}/sessions`)
      const sessionsData = await sessionsResponse.json()
      const selectedSessionIds = sessionsData.map((s: any) => s.id)

      setEditingPackage(pkg)
      setFormData({
        name: pkg.name,
        price: pkg.price,
        discount_price: pkg.discount_price,
        session_count: pkg.session_count,
        duration_months: pkg.duration_months,
        features: pkg.features,
        status: pkg.status,
        selected_sessions: selectedSessionIds,
      })
      setIsCreateDialogOpen(true)
    } catch (error) {
      console.error("Error loading package sessions:", error)
      alert("Gagal memuat data sesi paket")
    }
  }

  const handleDelete = async (packageId: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus paket ini?")) {
      try {
        const response = await fetch(`/api/admin/packages/${packageId}`, {
          method: "DELETE",
        })
        if (response.ok) {
          await loadData()
        }
      } catch (error) {
        console.error("Error deleting package:", error)
      }
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  if (!user || user.role !== "admin") {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/admin">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali ke Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Kelola Paket</h1>
                <p className="text-sm text-gray-500">Buat dan kelola paket tryout</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Paket
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl bg-white">
                  <DialogHeader>
                    <DialogTitle>
                      {editingPackage ? "Edit Paket" : "Tambah Paket Baru"}
                    </DialogTitle>
                    <DialogDescription>
                      {editingPackage 
                        ? "Edit informasi paket tryout" 
                        : "Buat paket tryout baru dengan memilih sesi yang sudah ada"
                      }
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                      <div>
                        <Label htmlFor="name">Nama Paket</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="price">Harga Asli</Label>
                          <Input
                            id="price"
                            type="number"
                            value={formData.price || ""}
                            onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="discount_price">Harga Diskon</Label>
                          <Input
                            id="discount_price"
                            type="number"
                            value={formData.discount_price || ""}
                            onChange={(e) => setFormData({ ...formData, discount_price: parseInt(e.target.value) || 0 })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="duration_months">Durasi (Bulan)</Label>
                          <Input
                            id="duration_months"
                            type="number"
                            value={formData.duration_months || ""}
                            onChange={(e) => setFormData({ ...formData, duration_months: parseInt(e.target.value) || 0 })}
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="features">Fitur-fitur (pisahkan dengan koma)</Label>
                        <Textarea
                          id="features"
                          value={formData.features.join(", ")}
                          onChange={(e) => setFormData({ ...formData, features: e.target.value.split(", ") })}
                          placeholder="Contoh: 15x Sesi Tryout SKD Premium, Masa aktif 6 bulan, Peringkat nasional"
                        />
                      </div>
                      <div>
                        <Label htmlFor="selected_sessions">Pilih Sesi</Label>
                                                 <Select
                           value=""
                           onValueChange={(sessionId) => {
                             if (sessionId && !formData.selected_sessions.includes(sessionId)) {
                               const newSelectedSessions = [...formData.selected_sessions, sessionId]
                               setFormData({
                                 ...formData,
                                 selected_sessions: newSelectedSessions,
                                 session_count: newSelectedSessions.length
                               })
                             }
                           }}
                         >
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih sesi untuk ditambahkan ke paket" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableSessions
                              .filter(session => !formData.selected_sessions.includes(session.id))
                              .map(session => (
                                <SelectItem key={session.id} value={session.id}>
                                  {session.name} ({session.question_count} soal)
                                </SelectItem>
                              ))
                            }
                          </SelectContent>
                        </Select>
                        {formData.selected_sessions.length > 0 && (
                          <div className="mt-2 space-y-2">
                            <p className="text-sm font-medium">Sesi yang dipilih:</p>
                            {formData.selected_sessions.map(sessionId => {
                              const session = availableSessions.find(s => s.id === sessionId)
                              return session ? (
                                <div key={sessionId} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                  <span className="text-sm">{session.name}</span>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                                                         onClick={() => {
                                       const newSelectedSessions = formData.selected_sessions.filter(id => id !== sessionId)
                                       setFormData({
                                         ...formData,
                                         selected_sessions: newSelectedSessions,
                                         session_count: newSelectedSessions.length
                                       })
                                     }}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              ) : null
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={resetForm}>
                        Batal
                      </Button>
                      <Button type="submit">{editingPackage ? "Update" : "Simpan"}</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Daftar Paket Tryout</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Paket</TableHead>
                    <TableHead>Harga</TableHead>
                    <TableHead>Jumlah Sesi</TableHead>
                    <TableHead>Durasi</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {packages.map((pkg) => (
                    <TableRow key={pkg.id}>
                      <TableCell className="font-medium">{pkg.name}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-lg font-semibold text-green-600">
                            {formatCurrency(pkg.discount_price || pkg.price)}
                          </div>
                          {pkg.discount_price && pkg.discount_price < pkg.price && (
                            <div className="text-sm text-gray-500 line-through">
                              {formatCurrency(pkg.price)}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {pkg.sessions_count || 0} sesi
                        </Badge>
                      </TableCell>
                      <TableCell>{pkg.duration_months} bulan</TableCell>
                      <TableCell>
                        <Badge variant={pkg.status === "active" ? "default" : "secondary"}>
                          {pkg.status === "active" ? "Aktif" : "Nonaktif"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Link href={`/admin/paket/${pkg.id}/sesi`}>
                            <Button variant="outline" size="sm">
                              <FileText className="w-4 h-4 mr-1" />
                              Kelola Sesi
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(pkg)}
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(pkg.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Hapus
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
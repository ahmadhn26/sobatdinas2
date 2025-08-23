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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Edit, FileText, Trash2, ArrowLeft } from "lucide-react"
import Link from "next/link"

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
  questions_count?: number
}

export default function AdminSessionsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingSession, setEditingSession] = useState<Session | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    duration_minutes: 100,
    question_count: 110,
    twk_count: 30,
    tiu_count: 35,
    tkp_count: 45,
    order_number: 1,
    status: "active" as "active" | "inactive",
  })

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
      return
    }
    loadSessions()
  }, [user, router])

  const loadSessions = async () => {
    try {
      const response = await fetch("/api/admin/sessions")
      const data = await response.json()
      setSessions(data || [])
    } catch (error) {
      console.error("Error loading sessions:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingSession ? "/api/admin/sessions" : "/api/admin/sessions"
      const method = editingSession ? "PUT" : "POST"
      const payload = editingSession 
        ? { ...formData, id: editingSession.id }
        : formData

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        await loadSessions()
        resetForm()
      } else {
        const errorData = await response.json()
        console.error("Error response:", errorData)
        alert("Gagal menyimpan sesi: " + (errorData.error || "Unknown error"))
      }
    } catch (error) {
      console.error("Error saving session:", error)
      alert("Gagal menyimpan sesi: " + error)
    }
  }

  const resetForm = () => {
    const nextOrderNumber = sessions.length > 0 ? Math.max(...sessions.map(s => s.order_number)) + 1 : 1
    setFormData({
      name: "",
      description: "",
      duration_minutes: 100,
      question_count: 110,
      twk_count: 30,
      tiu_count: 35,
      tkp_count: 45,
      order_number: nextOrderNumber,
      status: "active",
    })
    setEditingSession(null)
    setIsCreateDialogOpen(false)
  }

  const handleEdit = (session: Session) => {
    setEditingSession(session)
    setFormData({
      name: session.name,
      description: session.description,
      duration_minutes: session.duration_minutes,
      question_count: session.question_count,
      twk_count: session.twk_count,
      tiu_count: session.tiu_count,
      tkp_count: session.tkp_count,
      order_number: session.order_number,
      status: session.status,
    })
    setIsCreateDialogOpen(true)
  }

  const handleDelete = async (sessionId: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus sesi ini?")) {
      try {
        const response = await fetch(`/api/admin/sessions/${sessionId}`, {
          method: "DELETE",
        })
        if (response.ok) {
          await loadSessions()
        }
      } catch (error) {
        console.error("Error deleting session:", error)
      }
    }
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
                <h1 className="text-2xl font-bold text-gray-900">Kelola Sesi</h1>
                <p className="text-sm text-gray-500">Buat dan kelola sesi tryout</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Sesi
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl bg-white">
                  <DialogHeader>
                    <DialogTitle>
                      {editingSession ? "Edit Sesi" : "Tambah Sesi Baru"}
                    </DialogTitle>
                    <DialogDescription>
                      {editingSession 
                        ? "Edit informasi sesi tryout" 
                        : "Buat sesi tryout baru dengan konfigurasi soal"
                      }
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Nama Sesi</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="order_number">Urutan</Label>
                          <Input
                            id="order_number"
                            type="number"
                            value={formData.order_number || ""}
                            onChange={(e) => setFormData({ ...formData, order_number: parseInt(e.target.value) || 0 })}
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="description">Deskripsi</Label>
                        <Textarea
                          id="description"
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          placeholder="Deskripsi singkat tentang sesi ini"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="duration_minutes">Durasi (Menit)</Label>
                          <Input
                            id="duration_minutes"
                            type="number"
                            value={formData.duration_minutes || ""}
                            onChange={(e) => setFormData({ ...formData, duration_minutes: parseInt(e.target.value) || 0 })}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="question_count">Total Soal</Label>
                          <Input
                            id="question_count"
                            type="number"
                            value={formData.question_count || ""}
                            onChange={(e) => setFormData({ ...formData, question_count: parseInt(e.target.value) || 0 })}
                            required
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="twk_count">Soal TWK</Label>
                          <Input
                            id="twk_count"
                            type="number"
                            value={formData.twk_count || ""}
                            onChange={(e) => setFormData({ ...formData, twk_count: parseInt(e.target.value) || 0 })}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="tiu_count">Soal TIU</Label>
                          <Input
                            id="tiu_count"
                            type="number"
                            value={formData.tiu_count || ""}
                            onChange={(e) => setFormData({ ...formData, tiu_count: parseInt(e.target.value) || 0 })}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="tkp_count">Soal TKP</Label>
                          <Input
                            id="tkp_count"
                            type="number"
                            value={formData.tkp_count || ""}
                            onChange={(e) => setFormData({ ...formData, tkp_count: parseInt(e.target.value) || 0 })}
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={resetForm}>
                        Batal
                      </Button>
                      <Button type="submit">{editingSession ? "Update" : "Simpan"}</Button>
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
              <CardTitle>Daftar Sesi</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Sesi</TableHead>
                    <TableHead>Durasi</TableHead>
                    <TableHead>Total Soal</TableHead>
                    <TableHead>Komposisi Soal</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sessions.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell className="font-medium">{session.name}</TableCell>
                      <TableCell>{session.duration_minutes} menit</TableCell>
                      <TableCell>{session.question_count} soal</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>TWK: {session.twk_count}</div>
                          <div>TIU: {session.tiu_count}</div>
                          <div>TKP: {session.tkp_count}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={session.status === "active" ? "default" : "secondary"}>
                          {session.status === "active" ? "Aktif" : "Nonaktif"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Link href={`/admin/sesi/${session.id}/soal`}>
                            <Button variant="outline" size="sm">
                              <FileText className="w-4 h-4 mr-1" />
                              Kelola Soal
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(session)}
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(session.id)}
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
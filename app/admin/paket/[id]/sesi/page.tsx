"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { use } from "react"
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
import { Plus, Edit, Settings, ArrowLeft, FileText } from "lucide-react"
import Link from "next/link"

interface Package {
  id: string
  name: string
  session_count: number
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
  status: "active" | "inactive"
  created_at: string
}

export default function AdminSessionsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const { user } = useAuth()
  const router = useRouter()
  const [package_, setPackage] = useState<Package | null>(null)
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
    loadData()
  }, [user, router, resolvedParams.id])

  const loadData = async () => {
    try {
      // Load package info
      const packageResponse = await fetch(`/api/admin/packages`)
      const allPackages = await packageResponse.json()
      const packageData = allPackages.find((p: Package) => p.id === resolvedParams.id)
      setPackage(packageData)

      // Load sessions
      const sessionsResponse = await fetch(`/api/admin/sessions/${resolvedParams.id}`)
      const sessionsData = await sessionsResponse.json()
      setSessions(sessionsData || [])
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingSession 
        ? `/api/admin/sessions`
        : `/api/admin/sessions/${resolvedParams.id}`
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
        await loadData()
        resetForm()
      }
    } catch (error) {
      console.error("Error saving session:", error)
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
              <Link href="/admin/paket">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali ke Paket
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-blue-600">Kelola Sesi</h1>
                {package_ && <p className="text-sm text-gray-600">{package_.name}</p>}
              </div>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => resetForm()}>
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Sesi
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{editingSession ? "Edit Sesi" : "Tambah Sesi Baru"}</DialogTitle>
                  <DialogDescription>
                    {editingSession ? "Update informasi sesi tryout" : "Buat sesi tryout baru (110 soal per sesi)"}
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
                        <Label htmlFor="order_number">Urutan Sesi</Label>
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
                        placeholder="Deskripsi sesi tryout ini..."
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
                          disabled
                        />
                        <p className="text-xs text-gray-500 mt-1">Standar: 110 soal per sesi</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="twk_count">Jumlah TWK</Label>
                        <Input
                          id="twk_count"
                          type="number"
                          value={formData.twk_count || ""}
                          onChange={(e) => setFormData({ ...formData, twk_count: parseInt(e.target.value) || 0 })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="tiu_count">Jumlah TIU</Label>
                        <Input
                          id="tiu_count"
                          type="number"
                          value={formData.tiu_count || ""}
                          onChange={(e) => setFormData({ ...formData, tiu_count: parseInt(e.target.value) || 0 })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="tkp_count">Jumlah TKP</Label>
                        <Input
                          id="tkp_count"
                          type="number"
                          value={formData.tkp_count || ""}
                          onChange={(e) => setFormData({ ...formData, tkp_count: parseInt(e.target.value) || 0 })}
                          required
                        />
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      Total: {formData.twk_count + formData.tiu_count + formData.tkp_count} soal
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
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : (
          <>
            {/* Package Info */}
            {package_ && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Informasi Paket</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Nama Paket</p>
                      <p className="font-semibold">{package_.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Target Sesi</p>
                      <p className="font-semibold">{package_.session_count} sesi</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Sesi Saat Ini</p>
                      <p className="font-semibold">{sessions.length} sesi</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <Badge variant={sessions.length >= package_.session_count ? "default" : "secondary"}>
                        {sessions.length >= package_.session_count ? "Lengkap" : "Perlu Sesi"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Sessions Table */}
            <Card>
              <CardHeader>
                <CardTitle>Daftar Sesi</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Urutan</TableHead>
                      <TableHead>Nama Sesi</TableHead>
                      <TableHead>Durasi</TableHead>
                      <TableHead>Distribusi Soal</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sessions.map((session) => (
                      <TableRow key={session.id}>
                        <TableCell>
                          <Badge variant="outline">#{session.order_number}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">
                          <div>
                            <div>{session.name}</div>
                            {session.description && (
                              <div className="text-sm text-gray-500 mt-1">{session.description}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{session.duration_minutes} menit</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">
                              <span className="font-medium">TWK:</span> {session.twk_count} |{" "}
                              <span className="font-medium">TIU:</span> {session.tiu_count} |{" "}
                              <span className="font-medium">TKP:</span> {session.tkp_count}
                            </div>
                            <div className="text-sm text-gray-500">
                              Total: {session.question_count} soal
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={session.status === "active" ? "default" : "secondary"}>
                            {session.status === "active" ? "Aktif" : "Nonaktif"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Link href={`/admin/paket/${resolvedParams.id}/sesi/${session.id}/soal`}>
                              <Button variant="outline" size="sm">
                                <FileText className="w-4 h-4 mr-1" />
                                Kelola Soal
                              </Button>
                            </Link>
                            <Button variant="outline" size="sm" onClick={() => handleEdit(session)}>
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
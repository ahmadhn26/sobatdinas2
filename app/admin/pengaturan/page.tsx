"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Save, Settings, Users, Target } from "lucide-react"
import Link from "next/link"

export default function PengaturanWebsite() {
  const { user } = useAuth()
  const router = useRouter()

  const [generalSettings, setGeneralSettings] = useState({
    siteName: "Sobat Dinas",
    siteDescription: "Platform tryout SKD terbaik untuk CPNS & Sekolah Kedinasan",
    contactEmail: "support@sobatdinas.id",
    whatsappNumber: "+62 812-3456-7890",
    instagramUrl: "https://instagram.com/sobatdinas",
    tiktokUrl: "https://tiktok.com/@sobatdinas",
    twitterUrl: "https://twitter.com/sobatdinas",
  })

  const [passingGrades, setPassingGrades] = useState({
    twk: 65,
    tiu: 80,
    tkp: 166,
    year: 2025,
  })

  const [adminAccounts, setAdminAccounts] = useState([
    { id: 1, name: "Super Admin", email: "admin@sobatdinas.id", role: "super_admin" },
    { id: 2, name: "Content Admin", email: "content@sobatdinas.id", role: "content_admin" },
  ])

  const [newAdmin, setNewAdmin] = useState({
    name: "",
    email: "",
    password: "",
    role: "content_admin",
  })

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
    }
  }, [user, router])

  if (!user || user.role !== "admin") {
    return <div>Loading...</div>
  }

  const handleSaveGeneral = () => {
    alert("Pengaturan umum berhasil disimpan!")
  }

  const handleSavePassingGrade = () => {
    alert("Passing grade berhasil diperbarui!")
  }

  const handleAddAdmin = () => {
    if (newAdmin.name && newAdmin.email && newAdmin.password) {
      const newId = Math.max(...adminAccounts.map((a) => a.id)) + 1
      setAdminAccounts([...adminAccounts, { ...newAdmin, id: newId }])
      setNewAdmin({ name: "", email: "", password: "", role: "content_admin" })
      alert("Admin baru berhasil ditambahkan!")
    }
  }

  const handleDeleteAdmin = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus admin ini?")) {
      setAdminAccounts(adminAccounts.filter((admin) => admin.id !== id))
    }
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
                  Kembali
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-blue-600">Pengaturan Website</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="general" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Pengaturan Umum</span>
            </TabsTrigger>
            <TabsTrigger value="passing-grade" className="flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>Passing Grade</span>
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Manajemen Admin</span>
            </TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>Pengaturan Umum Website</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium">Nama Website</label>
                    <Input
                      value={generalSettings.siteName}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, siteName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email Kontak</label>
                    <Input
                      value={generalSettings.contactEmail}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, contactEmail: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Deskripsi Website</label>
                  <Textarea
                    value={generalSettings.siteDescription}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, siteDescription: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium">Nomor WhatsApp</label>
                    <Input
                      value={generalSettings.whatsappNumber}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, whatsappNumber: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Instagram URL</label>
                    <Input
                      value={generalSettings.instagramUrl}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, instagramUrl: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium">TikTok URL</label>
                    <Input
                      value={generalSettings.tiktokUrl}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, tiktokUrl: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Twitter URL</label>
                    <Input
                      value={generalSettings.twitterUrl}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, twitterUrl: e.target.value })}
                    />
                  </div>
                </div>

                <Button onClick={handleSaveGeneral} className="w-full md:w-auto">
                  <Save className="w-4 h-4 mr-2" />
                  Simpan Pengaturan
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Passing Grade */}
          <TabsContent value="passing-grade">
            <Card>
              <CardHeader>
                <CardTitle>Pengaturan Passing Grade {passingGrades.year}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium">Tahun</label>
                    <Input
                      type="number"
                      value={passingGrades.year}
                      onChange={(e) => setPassingGrades({ ...passingGrades, year: Number.parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="text-sm font-medium">TWK (Tes Wawasan Kebangsaan)</label>
                    <Input
                      type="number"
                      value={passingGrades.twk}
                      onChange={(e) => setPassingGrades({ ...passingGrades, twk: Number.parseInt(e.target.value) })}
                    />
                    <p className="text-xs text-gray-500 mt-1">Skor minimal untuk lulus TWK</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">TIU (Tes Intelegensi Umum)</label>
                    <Input
                      type="number"
                      value={passingGrades.tiu}
                      onChange={(e) => setPassingGrades({ ...passingGrades, tiu: Number.parseInt(e.target.value) })}
                    />
                    <p className="text-xs text-gray-500 mt-1">Skor minimal untuk lulus TIU</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">TKP (Tes Karakteristik Pribadi)</label>
                    <Input
                      type="number"
                      value={passingGrades.tkp}
                      onChange={(e) => setPassingGrades({ ...passingGrades, tkp: Number.parseInt(e.target.value) })}
                    />
                    <p className="text-xs text-gray-500 mt-1">Skor minimal untuk lulus TKP</p>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Informasi Passing Grade</h4>
                  <p className="text-sm text-blue-700">
                    Passing grade akan digunakan untuk menentukan status kelulusan peserta tryout. Pastikan nilai yang
                    dimasukkan sesuai dengan standar terbaru dari BKN.
                  </p>
                </div>

                <Button onClick={handleSavePassingGrade} className="w-full md:w-auto">
                  <Save className="w-4 h-4 mr-2" />
                  Simpan Passing Grade
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin Management */}
          <TabsContent value="admin">
            <div className="space-y-6">
              {/* Add New Admin */}
              <Card>
                <CardHeader>
                  <CardTitle>Tambah Admin Baru</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Nama Lengkap</label>
                      <Input
                        value={newAdmin.name}
                        onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                        placeholder="Masukkan nama lengkap"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Email</label>
                      <Input
                        type="email"
                        value={newAdmin.email}
                        onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                        placeholder="admin@sobatdinas.id"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Password</label>
                      <Input
                        type="password"
                        value={newAdmin.password}
                        onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                        placeholder="Minimal 8 karakter"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Role</label>
                      <select
                        value={newAdmin.role}
                        onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      >
                        <option value="content_admin">Content Admin</option>
                        <option value="super_admin">Super Admin</option>
                      </select>
                    </div>
                  </div>
                  <Button onClick={handleAddAdmin}>
                    <Users className="w-4 h-4 mr-2" />
                    Tambah Admin
                  </Button>
                </CardContent>
              </Card>

              {/* Admin List */}
              <Card>
                <CardHeader>
                  <CardTitle>Daftar Admin</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {adminAccounts.map((admin) => (
                      <div key={admin.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{admin.name}</h4>
                          <p className="text-sm text-gray-600">{admin.email}</p>
                          <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full mt-1">
                            {admin.role === "super_admin" ? "Super Admin" : "Content Admin"}
                          </span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteAdmin(admin.id)}
                          disabled={admin.role === "super_admin"}
                        >
                          Hapus
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

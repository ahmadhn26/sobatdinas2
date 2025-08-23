"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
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
import { toast } from "@/hooks/use-toast"
import { Eye, Edit, Trash2, Plus, ArrowLeft } from "lucide-react"

export default function AdminKontenPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("paket")
  const [editingItem, setEditingItem] = useState<any>(null)
  const [viewingItem, setViewingItem] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterKategori, setFilterKategori] = useState("all")
  const [filterTingkat, setFilterTingkat] = useState("all")
  const [selectedPackage, setSelectedPackage] = useState<any>(null)
  const [paketList, setPaketList] = useState([])
  const [soalList, setSoalList] = useState([])
  const [sesiList, setSesiList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    if (activeTab === "soal") {
      loadData()
    }
  }, [selectedPackage, activeTab])

  const loadData = async () => {
    try {
      setLoading(true)
      const [paketResponse, soalResponse, sesiResponse] = await Promise.all([
        fetch("/api/admin/packages"),
        fetch(`/api/admin/questions${selectedPackage ? `?package_id=${selectedPackage.id}` : ""}`),
        fetch("/api/admin/sessions"),
      ])

      if (paketResponse.ok) setPaketList(await paketResponse.json())
      if (soalResponse.ok) setSoalList(await soalResponse.json())
      if (sesiResponse.ok) setSesiList(await sesiResponse.json())
    } catch (error) {
      console.error("Error loading data:", error)
      toast({ title: "Error", description: "Gagal memuat data dari database", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (formData: any) => {
    try {
      let response
      const isEdit = editingItem?.id
      const method = isEdit ? "PUT" : "POST"
      const body = isEdit ? { ...formData, id: editingItem.id } : formData

      if (activeTab === "paket") {
        response = await fetch("/api/admin/packages", {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })
      } else if (activeTab === "soal") {
        response = await fetch("/api/admin/questions", {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })
      } else if (activeTab === "sesi") {
        response = await fetch("/api/admin/sessions", {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })
      }

      if (response?.ok) {
        toast({ title: "Berhasil", description: isEdit ? "Data berhasil diperbarui" : "Data berhasil ditambahkan" })
        setIsDialogOpen(false)
        setEditingItem(null)
        loadData()
      } else {
        throw new Error("Failed to save data")
      }
    } catch (error) {
      console.error("Error saving data:", error)
      toast({ title: "Error", description: "Gagal menyimpan data", variant: "destructive" })
    }
  }

  const handleDelete = async (id: number, type: string) => {
    try {
      const endpoints = { paket: "/api/admin/packages", soal: "/api/admin/questions", sesi: "/api/admin/sessions" }
      const response = await fetch(endpoints[type], {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      })

      if (response.ok) {
        toast({ title: "Berhasil", description: `${type} berhasil dihapus` })
        loadData()
      } else {
        throw new Error(`Failed to delete ${type}`)
      }
    } catch (error) {
      console.error(`Error deleting ${type}:`, error)
      toast({ title: "Error", description: `Gagal menghapus ${type}`, variant: "destructive" })
    }
  }

  const filteredBankSoal = soalList.filter((soal: any) => {
    const matchesSearch = soal?.question_text?.toLowerCase().includes(searchTerm.toLowerCase()) || false
    const matchesKategori = filterKategori === "all" || soal?.category === filterKategori
    const matchesTingkat = filterTingkat === "all" || soal?.difficulty === filterTingkat
    return matchesSearch && matchesKategori && matchesTingkat
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data dari database...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Manajemen Konten Tryout</h1>
          <p className="text-gray-600">Kelola paket tryout, bank soal, dan sesi ujian</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white shadow-sm">
            <TabsTrigger value="paket" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              Paket Tryout
            </TabsTrigger>
            <TabsTrigger value="soal" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              Bank Soal
            </TabsTrigger>
            <TabsTrigger value="sesi" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              Sesi Tryout
            </TabsTrigger>
          </TabsList>

          {/* Paket Tryout Tab */}
          <TabsContent value="paket">
            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-xl">Paket Tryout</CardTitle>
                    <CardDescription className="text-blue-100">Kelola paket tryout yang tersedia</CardDescription>
                  </div>
                  <Dialog open={isDialogOpen && activeTab === "paket"} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button
                        className="bg-white text-blue-600 hover:bg-blue-50"
                        onClick={() => {
                          setEditingItem(null)
                          setIsDialogOpen(true)
                        }}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Tambah Paket
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-white max-w-md">
                      <DialogHeader className="bg-blue-600 text-white p-4 -m-6 mb-4 rounded-t-lg">
                        <DialogTitle>{editingItem ? "Edit" : "Tambah"} Paket Tryout</DialogTitle>
                        <DialogDescription className="text-blue-100">
                          {editingItem ? "Update" : "Buat"} paket tryout baru
                        </DialogDescription>
                      </DialogHeader>
                      <PaketForm
                        item={editingItem}
                        onSave={handleSave}
                        onCancel={() => {
                          setIsDialogOpen(false)
                          setEditingItem(null)
                        }}
                      />
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {paketList.map((paket: any) => (
                    <Card key={paket.id} className="border border-gray-200 hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-semibold text-gray-900">{paket.name}</h3>
                          <Badge variant={paket.status === "active" ? "default" : "secondary"}>{paket.status}</Badge>
                        </div>
                        <div className="mb-2">
                          {paket.discount_price ? (
                            <div>
                              <p className="text-lg text-gray-500 line-through">
                                Rp {paket.price?.toLocaleString("id-ID")}
                              </p>
                              <p className="text-2xl font-bold text-blue-600">
                                Rp {paket.discount_price?.toLocaleString("id-ID")}
                              </p>
                            </div>
                          ) : (
                            <p className="text-2xl font-bold text-blue-600">
                              Rp {paket.price?.toLocaleString("id-ID")}
                            </p>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{paket.features}</p>
                        <p className="text-sm text-gray-500 mb-4">Terjual: {paket.sold_count || 0}</p>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => setViewingItem(paket)} className="flex-1">
                            <Eye className="h-3 w-3 mr-1" />
                            Lihat
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingItem(paket)
                              setIsDialogOpen(true)
                            }}
                            className="flex-1"
                          >
                            <Edit className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700 bg-transparent"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="bg-white">
                              <AlertDialogHeader>
                                <AlertDialogTitle className="text-red-600">Hapus Paket</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Apakah Anda yakin ingin menghapus paket "{paket.name}"? Tindakan ini tidak dapat
                                  dibatalkan.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Batal</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(paket.id, "paket")}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Hapus
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bank Soal Tab */}
          <TabsContent value="soal">
            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-xl">Bank Soal</CardTitle>
                    <CardDescription className="text-green-100">
                      {selectedPackage ? `Soal untuk ${selectedPackage.name}` : "Pilih paket untuk melihat soal"}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    {selectedPackage && (
                      <Button
                        variant="outline"
                        className="bg-white text-green-600 hover:bg-green-50"
                        onClick={() => setSelectedPackage(null)}
                      >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Kembali ke Paket
                      </Button>
                    )}
                    {selectedPackage && (
                      <Dialog open={isDialogOpen && activeTab === "soal"} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                          <Button
                            className="bg-white text-green-600 hover:bg-green-50"
                            onClick={() => {
                              setEditingItem(null)
                              setIsDialogOpen(true)
                            }}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Tambah Soal
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white max-w-2xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader className="bg-green-600 text-white p-4 -m-6 mb-4 rounded-t-lg">
                            <DialogTitle>{editingItem ? "Edit" : "Tambah"} Soal</DialogTitle>
                            <DialogDescription className="text-green-100">
                              {editingItem ? "Update" : "Buat"} soal untuk {selectedPackage.name}
                            </DialogDescription>
                          </DialogHeader>
                          <SoalForm
                            item={editingItem}
                            packages={paketList}
                            selectedPackage={selectedPackage}
                            onSave={handleSave}
                            onCancel={() => {
                              setIsDialogOpen(false)
                              setEditingItem(null)
                            }}
                          />
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {!selectedPackage ? (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Pilih Paket Tryout</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {paketList.map((paket: any) => (
                        <Card
                          key={paket.id}
                          className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => setSelectedPackage(paket)}
                        >
                          <CardContent className="p-4">
                            <h4 className="font-semibold text-lg mb-2">{paket.name}</h4>
                            <p className="text-sm text-gray-600 mb-2">Rp {paket.price?.toLocaleString("id-ID")}</p>
                            <p className="text-xs text-gray-500">Klik untuk melihat soal</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-4 mb-6">
                      <Input
                        placeholder="Cari soal..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1"
                      />
                      <Select value={filterKategori} onValueChange={setFilterKategori}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Kategori" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Semua</SelectItem>
                          <SelectItem value="TWK">TWK</SelectItem>
                          <SelectItem value="TIU">TIU</SelectItem>
                          <SelectItem value="TKP">TKP</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={filterTingkat} onValueChange={setFilterTingkat}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Tingkat" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Semua</SelectItem>
                          <SelectItem value="easy">Mudah</SelectItem>
                          <SelectItem value="medium">Sedang</SelectItem>
                          <SelectItem value="hard">Sulit</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-4">
                      {filteredBankSoal.map((soal: any) => (
                        <Card key={soal.id} className="border border-gray-200 hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div className="flex gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {soal.category}
                                </Badge>
                                <Badge
                                  variant={
                                    soal.difficulty === "easy"
                                      ? "default"
                                      : soal.difficulty === "medium"
                                        ? "secondary"
                                        : "destructive"
                                  }
                                  className="text-xs"
                                >
                                  {soal.difficulty}
                                </Badge>
                              </div>
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline" onClick={() => setViewingItem(soal)}>
                                  <Eye className="h-3 w-3 mr-1" />
                                  Lihat
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setEditingItem(soal)
                                    setIsDialogOpen(true)
                                  }}
                                >
                                  <Edit className="h-3 w-3 mr-1" />
                                  Edit
                                </Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="text-red-600 hover:text-red-700 bg-transparent"
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent className="bg-white">
                                    <AlertDialogHeader>
                                      <AlertDialogTitle className="text-red-600">Hapus Soal</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Apakah Anda yakin ingin menghapus soal ini? Tindakan ini tidak dapat dibatalkan.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Batal</AlertDialogCancel>
                                      <AlertDialogAction
                                        onClick={() => handleDelete(soal.id, "soal")}
                                        className="bg-red-600 hover:bg-red-700"
                                      >
                                        Hapus
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{soal.subcategory}</p>
                            <p className="text-gray-900 line-clamp-2">{soal.question_text}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sesi Tryout Tab */}
          <TabsContent value="sesi">
            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-t-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-xl">Sesi Tryout</CardTitle>
                    <CardDescription className="text-purple-100">Kelola sesi ujian tryout</CardDescription>
                  </div>
                  <Dialog open={isDialogOpen && activeTab === "sesi"} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button
                        className="bg-white text-purple-600 hover:bg-purple-50"
                        onClick={() => {
                          setEditingItem(null)
                          setIsDialogOpen(true)
                        }}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Buat Sesi
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-white max-w-md">
                      <DialogHeader className="bg-purple-600 text-white p-4 -m-6 mb-4 rounded-t-lg">
                        <DialogTitle>{editingItem ? "Edit" : "Buat"} Sesi Tryout</DialogTitle>
                        <DialogDescription className="text-purple-100">
                          {editingItem ? "Update" : "Buat"} sesi tryout baru
                        </DialogDescription>
                      </DialogHeader>
                      <SesiForm
                        item={editingItem}
                        onSave={handleSave}
                        onCancel={() => {
                          setIsDialogOpen(false)
                          setEditingItem(null)
                        }}
                      />
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {sesiList.map((sesi: any) => (
                    <Card key={sesi.id} className="border border-gray-200 hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-semibold text-gray-900">{sesi.name}</h3>
                          <Badge variant={sesi.status === "active" ? "default" : "secondary"}>{sesi.status}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">Soal TWK: {sesi.twk_count}</p>
                        <p className="text-sm text-gray-600 mb-2">Soal TIU: {sesi.tiu_count}</p>
                        <p className="text-sm text-gray-600 mb-2">Soal TKP: {sesi.tkp_count}</p>
                        <p className="text-sm text-gray-500 mb-4">Peserta: {sesi.peserta || 0}</p>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => setViewingItem(sesi)} className="flex-1">
                            <Eye className="h-3 w-3 mr-1" />
                            Lihat
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingItem(sesi)
                              setIsDialogOpen(true)
                            }}
                            className="flex-1"
                          >
                            <Edit className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700 bg-transparent"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="bg-white">
                              <AlertDialogHeader>
                                <AlertDialogTitle className="text-red-600">Hapus Sesi</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Apakah Anda yakin ingin menghapus sesi "{sesi.name}"? Tindakan ini tidak dapat
                                  dibatalkan.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Batal</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(sesi.id, "sesi")}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Hapus
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* View Dialog */}
        {viewingItem && (
          <Dialog open={!!viewingItem} onOpenChange={() => setViewingItem(null)}>
            <DialogContent className="bg-white max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader className="bg-gray-100 p-4 -m-6 mb-4 rounded-t-lg">
                <DialogTitle>
                  Detail {activeTab === "paket" ? "Paket" : activeTab === "soal" ? "Soal" : "Sesi"}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {activeTab === "paket" && (
                  <>
                    <div>
                      <Label className="font-semibold">Nama Paket</Label>
                      <p className="text-gray-900">{viewingItem.name}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Harga</Label>
                      <p className="text-gray-900">Rp {viewingItem.price?.toLocaleString("id-ID")}</p>
                    </div>
                    {viewingItem.discount_price && (
                      <div>
                        <Label className="font-semibold">Harga Diskon</Label>
                        <p className="text-gray-900">Rp {viewingItem.discount_price?.toLocaleString("id-ID")}</p>
                      </div>
                    )}
                    <div>
                      <Label className="font-semibold">Fitur</Label>
                      <p className="text-gray-900">{viewingItem.features}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Status</Label>
                      <p className="text-gray-900">{viewingItem.status}</p>
                    </div>
                  </>
                )}
                {activeTab === "soal" && (
                  <>
                    <div>
                      <Label className="font-semibold">Kategori</Label>
                      <p className="text-gray-900">{viewingItem.category}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Sub Materi</Label>
                      <p className="text-gray-900">{viewingItem.subcategory}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Tingkat Kesulitan</Label>
                      <p className="text-gray-900">{viewingItem.difficulty}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Soal</Label>
                      <p className="text-gray-900">{viewingItem.question_text}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Jawaban Benar</Label>
                      <p className="text-gray-900">{viewingItem.correct_answer}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Pembahasan</Label>
                      <p className="text-gray-900">{viewingItem.explanation}</p>
                    </div>
                  </>
                )}
                {activeTab === "sesi" && (
                  <>
                    <div>
                      <Label className="font-semibold">Nama Sesi</Label>
                      <p className="text-gray-900">{viewingItem.name}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Deskripsi</Label>
                      <p className="text-gray-900">{viewingItem.description}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Durasi (Menit)</Label>
                      <p className="text-gray-900">{viewingItem.duration_minutes}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Jumlah Soal TWK</Label>
                      <p className="text-gray-900">{viewingItem.twk_count}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Jumlah Soal TIU</Label>
                      <p className="text-gray-900">{viewingItem.tiu_count}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Jumlah Soal TKP</Label>
                      <p className="text-gray-900">{viewingItem.tkp_count}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Status</Label>
                      <p className="text-gray-900">{viewingItem.status}</p>
                    </div>
                  </>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}

const PaketForm = ({ item, onSave }: { item?: any; onSave: (data: any) => void }) => {
  const [formData, setFormData] = useState({
    name: item?.name || "",
    price: item?.price || 0,
    discount_price: item?.discount_price || "",
    features: item?.features || [],
    status: item?.status || "active",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const submitData = {
      ...formData,
      price: Number(formData.price),
      discount_price: formData.discount_price ? Number(formData.discount_price) : null,
      features: Array.isArray(formData.features) ? formData.features : [formData.features].filter(Boolean),
    }
    onSave(submitData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Nama Paket</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="price">Harga</Label>
        <Input
          id="price"
          type="number"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: Number.parseInt(e.target.value) })}
          required
        />
      </div>
      <div>
        <Label htmlFor="discount_price">Harga Diskon (Opsional)</Label>
        <Input
          id="discount_price"
          type="number"
          value={formData.discount_price}
          onChange={(e) =>
            setFormData({ ...formData, discount_price: e.target.value ? Number.parseInt(e.target.value) : "" })
          }
          placeholder="Kosongkan jika tidak ada diskon"
        />
      </div>
      <div>
        <Label htmlFor="features">Fitur (pisahkan dengan koma)</Label>
        <Textarea
          id="features"
          value={Array.isArray(formData.features) ? formData.features.join(", ") : formData.features}
          onChange={(e) => setFormData({ ...formData, features: e.target.value.split(",").map((f) => f.trim()) })}
          placeholder="Contoh: 5x Tryout SKD Premium, Masa aktif 3 bulan, Peringkat per sesi"
          required
        />
      </div>
      <div>
        <Label htmlFor="status">Status</Label>
        <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Aktif</SelectItem>
            <SelectItem value="inactive">Tidak Aktif</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          Simpan
        </Button>
        <Button type="button" variant="outline" onClick={() => onSave(null)} className="flex-1 bg-transparent">
          Batal
        </Button>
      </div>
    </form>
  )
}

const SoalForm = ({
  item,
  packages,
  selectedPackage,
  onSave,
}: { item?: any; packages: any[]; selectedPackage?: any; onSave: (data: any) => void }) => {
  const [formData, setFormData] = useState({
    category: item?.category || "TWK",
    subcategory: item?.subcategory || "",
    question_text: item?.question_text || "",
    option_a: item?.option_a || "",
    option_b: item?.option_b || "",
    option_c: item?.option_c || "",
    option_d: item?.option_d || "",
    option_e: item?.option_e || "",
    correct_answer: item?.correct_answer || "A",
    explanation: item?.explanation || "",
    difficulty: item?.difficulty || "easy",
    package_id: item?.package_id || selectedPackage?.id || "general",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const submitData = {
      ...formData,
      package_id: formData.package_id === "general" ? null : Number.parseInt(formData.package_id),
    }
    onSave(submitData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="package_id">Paket Tryout</Label>
        <Select
          value={formData.package_id?.toString() || "general"}
          onValueChange={(value) => setFormData({ ...formData, package_id: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Pilih paket (opsional)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="general">Soal Umum (Tidak terikat paket)</SelectItem>
            {packages.map((pkg: any) => (
              <SelectItem key={pkg.id} value={pkg.id.toString()}>
                {pkg.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="category">Kategori</Label>
        <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="TWK">TWK</SelectItem>
            <SelectItem value="TIU">TIU</SelectItem>
            <SelectItem value="TKP">TKP</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="subcategory">Sub Materi</Label>
        <Input
          id="subcategory"
          value={formData.subcategory}
          onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="difficulty">Tingkat Kesulitan</Label>
        <Select value={formData.difficulty} onValueChange={(value) => setFormData({ ...formData, difficulty: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="easy">Mudah</SelectItem>
            <SelectItem value="medium">Sedang</SelectItem>
            <SelectItem value="hard">Sulit</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="question_text">Pertanyaan</Label>
        <Textarea
          id="question_text"
          value={formData.question_text}
          onChange={(e) => setFormData({ ...formData, question_text: e.target.value })}
          required
          rows={3}
        />
      </div>
      <div className="grid grid-cols-1 gap-3">
        <div>
          <Label htmlFor="option_a">Pilihan A</Label>
          <Input
            id="option_a"
            value={formData.option_a}
            onChange={(e) => setFormData({ ...formData, option_a: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="option_b">Pilihan B</Label>
          <Input
            id="option_b"
            value={formData.option_b}
            onChange={(e) => setFormData({ ...formData, option_b: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="option_c">Pilihan C</Label>
          <Input
            id="option_c"
            value={formData.option_c}
            onChange={(e) => setFormData({ ...formData, option_c: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="option_d">Pilihan D</Label>
          <Input
            id="option_d"
            value={formData.option_d}
            onChange={(e) => setFormData({ ...formData, option_d: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="option_e">Pilihan E</Label>
          <Input
            id="option_e"
            value={formData.option_e}
            onChange={(e) => setFormData({ ...formData, option_e: e.target.value })}
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="correct_answer">Jawaban Benar</Label>
        <Select
          value={formData.correct_answer}
          onValueChange={(value) => setFormData({ ...formData, correct_answer: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="A">A</SelectItem>
            <SelectItem value="B">B</SelectItem>
            <SelectItem value="C">C</SelectItem>
            <SelectItem value="D">D</SelectItem>
            <SelectItem value="E">E</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="explanation">Pembahasan</Label>
        <Textarea
          id="explanation"
          value={formData.explanation}
          onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
          required
          rows={3}
        />
      </div>
      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          Simpan
        </Button>
        <Button type="button" variant="outline" onClick={() => onSave(null)} className="flex-1 bg-transparent">
          Batal
        </Button>
      </div>
    </form>
  )
}

const SesiForm = ({ item, onSave }: { item?: any; onSave: (data: any) => void }) => {
  const [formData, setFormData] = useState({
    name: item?.name || "",
    description: item?.description || "",
    duration_minutes: item?.duration_minutes || 100,
    twk_count: item?.twk_count || 30,
    tiu_count: item?.tiu_count || 35,
    tkp_count: item?.tkp_count || 45,
    status: item?.status || "active",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
        <Label htmlFor="description">Deskripsi</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="twk_count">Jumlah Soal TWK</Label>
          <Input
            id="twk_count"
            type="number"
            value={formData.twk_count}
            onChange={(e) => setFormData({ ...formData, twk_count: Number(e.target.value) })}
            required
          />
        </div>
        <div>
          <Label htmlFor="tiu_count">Jumlah Soal TIU</Label>
          <Input
            id="tiu_count"
            type="number"
            value={formData.tiu_count}
            onChange={(e) => setFormData({ ...formData, tiu_count: Number(e.target.value) })}
            required
          />
        </div>
        <div>
          <Label htmlFor="tkp_count">Jumlah Soal TKP</Label>
          <Input
            id="tkp_count"
            type="number"
            value={formData.tkp_count}
            onChange={(e) => setFormData({ ...formData, tkp_count: Number(e.target.value) })}
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="status">Status</Label>
        <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Aktif</SelectItem>
            <SelectItem value="inactive">Tidak Aktif</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          Simpan
        </Button>
        <Button type="button" variant="outline" onClick={() => onSave(null)} className="flex-1 bg-transparent">
          Batal
        </Button>
      </div>
    </form>
  )
}

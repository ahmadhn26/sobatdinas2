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
import { Eye, Edit, Trash2, Plus } from "lucide-react"

export default function KontenPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("paket")
  const [editingItem, setEditingItem] = useState<any>(null)
  const [viewingItem, setViewingItem] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterKategori, setFilterKategori] = useState("all")
  const [filterTingkat, setFilterTingkat] = useState("all")
  const [itemToDelete, setItemToDelete] = useState<any>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

  const [paketList, setPaketList] = useState([])
  const [soalList, setSoalList] = useState([])
  const [sesiList, setSesiList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)

      // Load packages
      const paketResponse = await fetch("/api/admin/packages")
      if (paketResponse.ok) {
        const paketData = await paketResponse.json()
        setPaketList(paketData)
      }

      // Load questions
      const soalResponse = await fetch("/api/admin/questions")
      if (soalResponse.ok) {
        const soalData = await soalResponse.json()
        setSoalList(soalData)
      }

      // Load sessions
      const sesiResponse = await fetch("/api/admin/sessions")
      if (sesiResponse.ok) {
        const sesiData = await sesiResponse.json()
        setSesiList(sesiData)
      }
    } catch (error) {
      console.error("Error loading data:", error)
      toast({
        title: "Error",
        description: "Gagal memuat data dari database",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  // Handlers for Paket Tryout
  const handleAddPaket = () => {
    setEditingItem(null)
    setIsDialogOpen(true)
  }

  const handleEditPaket = (paket: any) => {
    setEditingItem(paket)
    setIsDialogOpen(true)
  }

  const handleDeletePaket = (id: number) => {
    toast({
      title: "Paket Dihapus",
      description: "Paket tryout berhasil dihapus dari sistem.",
    })
  }

  const handleSavePaket = () => {
    toast({
      title: editingItem ? "Paket Diperbarui" : "Paket Ditambahkan",
      description: editingItem ? "Paket tryout berhasil diperbarui." : "Paket tryout baru berhasil ditambahkan.",
    })
    setIsDialogOpen(false)
    setEditingItem(null)
  }

  // Handlers for Bank Soal
  const handleViewSoal = (soal: any) => {
    setViewingItem(soal)
  }

  const handleAddSoal = () => {
    setEditingItem({
      id: null,
      soal: "",
      kategori: "TIU",
      subMateri: "",
      tingkat: "Mudah",
      jawaban: "A",
      pembahasan: "",
      pilihanA: "",
      pilihanB: "",
      pilihanC: "",
      pilihanD: "",
      pilihanE: "",
    })
    setIsDialogOpen(true)
  }

  const handleEditSoal = (soal: any) => {
    setEditingItem({
      ...soal,
      pilihanA: "Pilihan A",
      pilihanB: "Pilihan B",
      pilihanC: "Pilihan C",
      pilihanD: "Pilihan D",
      pilihanE: "Pilihan E",
    })
    setIsDialogOpen(true)
  }

  const handleSaveSoal = (formData: any) => {
    if (editingItem?.id) {
      setSoalList((prev) => prev.map((soal) => (soal.id === editingItem.id ? { ...editingItem, ...formData } : soal)))
    } else {
      const newSoal = {
        id: Date.now(),
        ...formData,
      }
      setSoalList((prev) => [...prev, newSoal])
    }

    toast({
      title: editingItem?.id ? "Soal Diperbarui" : "Soal Ditambahkan",
      description: editingItem?.id ? "Soal berhasil diperbarui." : "Soal baru berhasil ditambahkan.",
    })
    setIsDialogOpen(false)
    setEditingItem(null)
  }

  const handleAddSesi = () => {
    setEditingItem({
      id: null,
      nama: "",
      jumlahSoal: 110,
      status: "Draft",
      peserta: 0,
      deskripsi: "",
      durasi: 100,
    })
    setIsDialogOpen(true)
  }

  const handleEditSesi = (sesi: any) => {
    setEditingItem(sesi)
    setIsDialogOpen(true)
  }

  const handleSaveSesi = (formData: any) => {
    if (editingItem?.id) {
      setSesiList((prev) => prev.map((sesi) => (sesi.id === editingItem.id ? { ...editingItem, ...formData } : sesi)))
    } else {
      const newSesi = {
        id: Date.now(),
        peserta: 0,
        ...formData,
      }
      setSesiList((prev) => [...prev, newSesi])
    }

    toast({
      title: editingItem?.id ? "Sesi Diperbarui" : "Sesi Ditambahkan",
      description: editingItem?.id ? "Sesi tryout berhasil diperbarui." : "Sesi tryout baru berhasil ditambahkan.",
    })
    setIsDialogOpen(false)
    setEditingItem(null)
  }

  const handleDeleteConfirm = (item: any, type: string) => {
    setItemToDelete({ ...item, type })
    setIsDeleteDialogOpen(true)
  }

  const handleDeleteExecute = () => {
    if (itemToDelete?.type === "soal") {
      setSoalList((prev) => prev.filter((soal) => soal.id !== itemToDelete.id))
      toast({
        title: "Soal Dihapus",
        description: "Soal berhasil dihapus dari bank soal.",
      })
    } else if (itemToDelete?.type === "sesi") {
      setSesiList((prev) => prev.filter((sesi) => sesi.id !== itemToDelete.id))
      toast({
        title: "Sesi Dihapus",
        description: "Sesi tryout berhasil dihapus.",
      })
    }
    setIsDeleteDialogOpen(false)
    setItemToDelete(null)
  }

  const handleDeleteSesi = (id: number) => {
    toast({
      title: "Sesi Dihapus",
      description: "Sesi tryout berhasil dihapus.",
    })
  }

  // Filter functions
  const filteredBankSoal = soalList.filter((soal) => {
    const matchesSearch = soal.soal.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesKategori = filterKategori === "all" || soal.kategori === filterKategori
    const matchesTingkat = filterTingkat === "all" || soal.tingkat === filterTingkat
    return matchesSearch && matchesKategori && matchesTingkat
  })

  // Filter functions
  const filteredSoal = soalList.filter((soal) => {
    const matchesSearch = soal.soal.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesKategori = filterKategori === "all" || soal.kategori === filterKategori
    const matchesTingkat = filterTingkat === "all" || soal.tingkat === filterTingkat
    return matchesSearch && matchesKategori && matchesTingkat
  })

  const handleSave = async (formData: any) => {
    try {
      let endpoint = ""
      let method = "POST"

      if (activeTab === "paket") {
        endpoint = "/api/admin/packages"
        if (editingItem) {
          endpoint += `/${editingItem.id}`
          method = "PUT"
        }
      } else if (activeTab === "bank-soal") {
        endpoint = "/api/admin/questions"
        if (editingItem) {
          endpoint += `/${editingItem.id}`
          method = "PUT"
        }
      } else if (activeTab === "sesi") {
        endpoint = "/api/admin/sessions"
        if (editingItem) {
          endpoint += `/${editingItem.id}`
          method = "PUT"
        }
      }

      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: "Berhasil",
          description: `${editingItem ? "Mengupdate" : "Menambah"} data berhasil`,
        })
        setIsDialogOpen(false)
        setEditingItem(null)
        loadData() // Reload data from database
      } else {
        throw new Error("Failed to save")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal menyimpan data",
        variant: "destructive",
      })
    }
  }

  const handleDelete = async (id: number) => {
    try {
      let endpoint = ""

      if (activeTab === "paket") {
        endpoint = `/api/admin/packages/${id}`
      } else if (activeTab === "bank-soal") {
        endpoint = `/api/admin/questions/${id}`
      } else if (activeTab === "sesi") {
        endpoint = `/api/admin/sessions/${id}`
      }

      const response = await fetch(endpoint, {
        method: "DELETE",
      })

      if (response.ok) {
        toast({
          title: "Berhasil",
          description: "Data berhasil dihapus",
        })
        loadData() // Reload data from database
      } else {
        throw new Error("Failed to delete")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal menghapus data",
        variant: "destructive",
      })
    }
  }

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
            <TabsTrigger value="bank-soal" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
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
                          <h3 className="font-semibold text-gray-900">{paket.nama}</h3>
                          <Badge variant={paket.status === "Aktif" ? "default" : "secondary"}>{paket.status}</Badge>
                        </div>
                        <p className="text-2xl font-bold text-blue-600 mb-2">
                          Rp {paket.harga?.toLocaleString("id-ID")}
                        </p>
                        <p className="text-sm text-gray-600 mb-3">{paket.fitur}</p>
                        <p className="text-sm text-gray-500 mb-4">Terjual: {paket.terjual || 0}</p>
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
                                  Apakah Anda yakin ingin menghapus paket "{paket.nama}"? Tindakan ini tidak dapat
                                  dibatalkan.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Batal</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(paket.id)}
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
          <TabsContent value="bank-soal">
            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-xl">Bank Soal</CardTitle>
                    <CardDescription className="text-green-100">Kelola koleksi soal tryout SKD</CardDescription>
                  </div>
                  <Dialog open={isDialogOpen && activeTab === "bank-soal"} onOpenChange={setIsDialogOpen}>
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
                          {editingItem ? "Update" : "Buat"} soal baru untuk bank soal
                        </DialogDescription>
                      </DialogHeader>
                      <SoalForm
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
                <div className="flex gap-4 mb-6">
                  <div className="flex-1">
                    <Input
                      placeholder="Cari soal..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full"
                    />
                  </div>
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
                      <SelectItem value="Mudah">Mudah</SelectItem>
                      <SelectItem value="Sedang">Sedang</SelectItem>
                      <SelectItem value="Sulit">Sulit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  {soalList
                    .filter((soal: any) => {
                      const matchSearch = soal.soal?.toLowerCase().includes(searchTerm.toLowerCase())
                      const matchKategori = filterKategori === "all" || soal.kategori === filterKategori
                      const matchTingkat = filterTingkat === "all" || soal.tingkat === filterTingkat
                      return matchSearch && matchKategori && matchTingkat
                    })
                    .map((soal: any) => (
                      <Card key={soal.id} className="border border-gray-200 hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex gap-2">
                              <Badge variant="outline" className="text-xs">
                                {soal.kategori}
                              </Badge>
                              <Badge
                                variant={
                                  soal.tingkat === "Mudah"
                                    ? "default"
                                    : soal.tingkat === "Sedang"
                                      ? "secondary"
                                      : "destructive"
                                }
                                className="text-xs"
                              >
                                {soal.tingkat}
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
                                      onClick={() => handleDeleteConfirm(soal, "soal")}
                                      className="bg-red-600 hover:bg-red-700"
                                    >
                                      Hapus
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{soal.subMateri}</p>
                          <p className="text-gray-900 line-clamp-2">{soal.soal}</p>
                        </CardContent>
                      </Card>
                    ))}
                </div>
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
                          <h3 className="font-semibold text-gray-900">{sesi.nama}</h3>
                          <Badge variant={sesi.status === "Aktif" ? "default" : "secondary"}>{sesi.status}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">Soal: {sesi.jumlahSoal}</p>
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
                                  Apakah Anda yakin ingin menghapus sesi "{sesi.nama}"? Tindakan ini tidak dapat
                                  dibatalkan.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Batal</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteConfirm(sesi, "sesi")}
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
                  Detail {activeTab === "paket" ? "Paket" : activeTab === "bank-soal" ? "Soal" : "Sesi"}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {activeTab === "paket" && (
                  <>
                    <div>
                      <Label className="font-semibold">Nama Paket</Label>
                      <p className="text-gray-900">{viewingItem.nama}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Harga</Label>
                      <p className="text-gray-900">Rp {viewingItem.harga?.toLocaleString("id-ID")}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Fitur</Label>
                      <p className="text-gray-900">{viewingItem.fitur}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Status</Label>
                      <p className="text-gray-900">{viewingItem.status}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Terjual</Label>
                      <p className="text-gray-900">{viewingItem.terjual || 0}</p>
                    </div>
                  </>
                )}
                {activeTab === "bank-soal" && (
                  <>
                    <div>
                      <Label className="font-semibold">Kategori</Label>
                      <p className="text-gray-900">{viewingItem.kategori}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Sub Materi</Label>
                      <p className="text-gray-900">{viewingItem.subMateri}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Tingkat Kesulitan</Label>
                      <p className="text-gray-900">{viewingItem.tingkat}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Soal</Label>
                      <p className="text-gray-900">{viewingItem.soal}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Jawaban Benar</Label>
                      <p className="text-gray-900">{viewingItem.jawaban}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Pembahasan</Label>
                      <p className="text-gray-900">{viewingItem.pembahasan}</p>
                    </div>
                  </>
                )}
                {activeTab === "sesi" && (
                  <>
                    <div>
                      <Label className="font-semibold">Nama Sesi</Label>
                      <p className="text-gray-900">{viewingItem.nama}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Jumlah Soal</Label>
                      <p className="text-gray-900">{viewingItem.jumlahSoal}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Status</Label>
                      <p className="text-gray-900">{viewingItem.status}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Peserta</Label>
                      <p className="text-gray-900">{viewingItem.peserta || 0}</p>
                    </div>
                  </>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}

        {/* Delete Dialog */}
        {isDeleteDialogOpen && (
          <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
            <DialogContent className="bg-white max-w-md">
              <DialogHeader className="bg-red-600 text-white p-4 -m-6 mb-4 rounded-t-lg">
                <DialogTitle>Hapus Data</DialogTitle>
                <DialogDescription>
                  Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.
                </DialogDescription>
              </DialogHeader>
              <div className="flex gap-2 pt-4">
                <Button type="button" variant="outline" onClick={handleDeleteExecute} className="flex-1 bg-transparent">
                  Hapus
                </Button>
                <Button type="button" onClick={() => setIsDeleteDialogOpen(false)} className="flex-1">
                  Batal
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}

// Form Components
function PaketForm({ item, onSave, onCancel }: any) {
  const [formData, setFormData] = useState({
    nama: item?.nama || "",
    harga: item?.harga || "",
    fitur: item?.fitur || "",
    status: item?.status || "Aktif",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="nama">Nama Paket</Label>
        <Input
          id="nama"
          value={formData.nama}
          onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="harga">Harga</Label>
        <Input
          id="harga"
          type="number"
          value={formData.harga}
          onChange={(e) => setFormData({ ...formData, harga: Number.parseInt(e.target.value) })}
          required
        />
      </div>
      <div>
        <Label htmlFor="fitur">Fitur</Label>
        <Textarea
          id="fitur"
          value={formData.fitur}
          onChange={(e) => setFormData({ ...formData, fitur: e.target.value })}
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
            <SelectItem value="Aktif">Aktif</SelectItem>
            <SelectItem value="Tidak Aktif">Tidak Aktif</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          Simpan
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
          Batal
        </Button>
      </div>
    </form>
  )
}

function SoalForm({ item, onSave, onCancel }: any) {
  const [formData, setFormData] = useState({
    soal: item?.soal || "",
    kategori: item?.kategori || "TWK",
    subMateri: item?.subMateri || "",
    tingkat: item?.tingkat || "Mudah",
    pilihanA: item?.pilihanA || "",
    pilihanB: item?.pilihanB || "",
    pilihanC: item?.pilihanC || "",
    pilihanD: item?.pilihanD || "",
    pilihanE: item?.pilihanE || "",
    jawaban: item?.jawaban || "A",
    pembahasan: item?.pembahasan || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="kategori">Kategori</Label>
        <Select value={formData.kategori} onValueChange={(value) => setFormData({ ...formData, kategori: value })}>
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
        <Label htmlFor="subMateri">Sub Materi</Label>
        <Input
          id="subMateri"
          value={formData.subMateri}
          onChange={(e) => setFormData({ ...formData, subMateri: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="tingkat">Tingkat Kesulitan</Label>
        <Select value={formData.tingkat} onValueChange={(value) => setFormData({ ...formData, tingkat: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Mudah">Mudah</SelectItem>
            <SelectItem value="Sedang">Sedang</SelectItem>
            <SelectItem value="Sulit">Sulit</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="soal">Pertanyaan</Label>
        <Textarea
          id="soal"
          value={formData.soal}
          onChange={(e) => setFormData({ ...formData, soal: e.target.value })}
          required
          rows={3}
        />
      </div>
      <div className="grid grid-cols-1 gap-3">
        <div>
          <Label htmlFor="pilihanA">Pilihan A</Label>
          <Input
            id="pilihanA"
            value={formData.pilihanA}
            onChange={(e) => setFormData({ ...formData, pilihanA: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="pilihanB">Pilihan B</Label>
          <Input
            id="pilihanB"
            value={formData.pilihanB}
            onChange={(e) => setFormData({ ...formData, pilihanB: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="pilihanC">Pilihan C</Label>
          <Input
            id="pilihanC"
            value={formData.pilihanC}
            onChange={(e) => setFormData({ ...formData, pilihanC: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="pilihanD">Pilihan D</Label>
          <Input
            id="pilihanD"
            value={formData.pilihanD}
            onChange={(e) => setFormData({ ...formData, pilihanD: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="pilihanE">Pilihan E</Label>
          <Input
            id="pilihanE"
            value={formData.pilihanE}
            onChange={(e) => setFormData({ ...formData, pilihanE: e.target.value })}
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="jawaban">Jawaban Benar</Label>
        <Select value={formData.jawaban} onValueChange={(value) => setFormData({ ...formData, jawaban: value })}>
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
        <Label htmlFor="pembahasan">Pembahasan</Label>
        <Textarea
          id="pembahasan"
          value={formData.pembahasan}
          onChange={(e) => setFormData({ ...formData, pembahasan: e.target.value })}
          required
          rows={3}
        />
      </div>
      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          Simpan
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
          Batal
        </Button>
      </div>
    </form>
  )
}

function SesiForm({ item, onSave, onCancel }: any) {
  const [formData, setFormData] = useState({
    nama: item?.nama || "",
    jumlahSoal: item?.jumlahSoal || 110,
    status: item?.status || "Draft",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="nama">Nama Sesi</Label>
        <Input
          id="nama"
          value={formData.nama}
          onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="jumlahSoal">Jumlah Soal</Label>
        <Input
          id="jumlahSoal"
          type="number"
          value={formData.jumlahSoal}
          onChange={(e) => setFormData({ ...formData, jumlahSoal: Number.parseInt(e.target.value) })}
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
            <SelectItem value="Draft">Draft</SelectItem>
            <SelectItem value="Aktif">Aktif</SelectItem>
            <SelectItem value="Tidak Aktif">Tidak Aktif</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          Simpan
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
          Batal
        </Button>
      </div>
    </form>
  )
}

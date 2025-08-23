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
import { Plus, Edit, ArrowLeft, Trash2, Search, Filter, Copy } from "lucide-react"
import { db, Session, Question } from "@/lib/database"
import Link from "next/link"

interface QuestionStats {
  total: number
  twk: number
  tiu: number
  tkp: number
}

export default function AdminQuestionsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const { user } = useAuth()
  const router = useRouter()
  const [session, setSession] = useState<Session | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [bankQuestions, setBankQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isBankDialogOpen, setIsBankDialogOpen] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedBankCategory, setSelectedBankCategory] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [bankSearchTerm, setBankSearchTerm] = useState("")
  const [stats, setStats] = useState<QuestionStats>({
    total: 0,
    twk: 0,
    tiu: 0,
    tkp: 0
  })
  const [formData, setFormData] = useState({
    category: "TWK" as "TWK" | "TIU" | "TKP",
    subcategory: "",
    question_text: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    option_e: "",
    correct_answer: "A" as "A" | "B" | "C" | "D" | "E",
    explanation: "",
    difficulty: "medium" as "easy" | "medium" | "hard",
    order_number: 1,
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
      // Load session info
      const { data: sessionData, error: sessionError } = await db.getSessionById(resolvedParams.id)
      if (sessionError) throw sessionError
      setSession(sessionData)

      // Load questions in this session
      const { data: questionsData, error: questionsError } = await db.getQuestionsBySessionId(resolvedParams.id)
      if (questionsError) throw questionsError
      setQuestions(questionsData || [])

      // Load bank questions (questions without session_id)
      const { data: bankQuestionsData, error: bankError } = await db.getAllQuestions()
      if (bankError) throw bankError
      const bankQuestionsList = bankQuestionsData || []
      const independentQuestions = bankQuestionsList.filter(q => !q.session_id)
      setBankQuestions(independentQuestions)

      // Calculate stats
      const stats = {
        total: questionsData?.length || 0,
        twk: questionsData?.filter(q => q.category === "TWK").length || 0,
        tiu: questionsData?.filter(q => q.category === "TIU").length || 0,
        tkp: questionsData?.filter(q => q.category === "TKP").length || 0,
      }
      setStats(stats)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const questionData = {
        ...formData,
        session_id: resolvedParams.id,
      }

      if (editingQuestion) {
        const result = await db.updateQuestion(editingQuestion.id, questionData)
        if (result.error) {
          console.error("Error updating question:", result.error)
          alert("Gagal mengupdate soal: " + result.error)
          return
        }
      } else {
        const result = await db.createQuestion(questionData)
        if (result.error) {
          console.error("Error creating question:", result.error)
          alert("Gagal menambah soal: " + result.error)
          return
        }
      }
      await loadData()
      resetForm()
    } catch (error) {
      console.error("Error saving question:", error)
      alert("Gagal menyimpan soal: " + error)
    }
  }

  const handleAddFromBank = async (question: Question) => {
    try {
      const questionData = {
        ...question,
        session_id: resolvedParams.id,
        order_number: questions.length + 1,
      }
      delete questionData.id // Remove id to create new question
      delete questionData.created_at

      await db.createQuestion(questionData)
      await loadData()
      setIsBankDialogOpen(false)
    } catch (error) {
      console.error("Error adding question from bank:", error)
    }
  }

  const resetForm = () => {
    const nextOrderNumber = questions.length > 0 ? Math.max(...questions.map(q => q.order_number)) + 1 : 1
    setFormData({
      category: "TWK",
      subcategory: "",
      question_text: "",
      option_a: "",
      option_b: "",
      option_c: "",
      option_d: "",
      option_e: "",
      correct_answer: "A",
      explanation: "",
      difficulty: "medium",
      order_number: nextOrderNumber,
    })
    setEditingQuestion(null)
    setIsCreateDialogOpen(false)
  }

  const handleEdit = (question: Question) => {
    setEditingQuestion(question)
    setFormData({
      category: question.category,
      subcategory: question.subcategory,
      question_text: question.question_text,
      option_a: question.option_a,
      option_b: question.option_b,
      option_c: question.option_c,
      option_d: question.option_d,
      option_e: question.option_e,
      correct_answer: question.correct_answer,
      explanation: question.explanation,
      difficulty: question.difficulty,
      order_number: question.order_number,
    })
    setIsCreateDialogOpen(true)
  }

  const handleDelete = async (questionId: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus soal ini dari sesi ini?")) {
      try {
        await db.deleteQuestion(questionId)
        await loadData()
      } catch (error) {
        console.error("Error deleting question:", error)
      }
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "TWK": return "bg-blue-100 text-blue-800"
      case "TIU": return "bg-green-100 text-green-800"
      case "TKP": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy": return "bg-green-100 text-green-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "hard": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const filteredQuestions = questions.filter(q => 
    selectedCategory === "all" || q.category === selectedCategory
  )

  const filteredBankQuestions = bankQuestions.filter(q => {
    const matchesCategory = selectedBankCategory === "all" || q.category === selectedBankCategory
    const matchesSearch = bankSearchTerm === "" || 
      q.question_text.toLowerCase().includes(bankSearchTerm.toLowerCase()) ||
      q.subcategory.toLowerCase().includes(bankSearchTerm.toLowerCase())
    
    return matchesCategory && matchesSearch
  })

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
              <Link href="/admin/sesi">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali ke Sesi
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Kelola Soal - {session?.name || "Loading..."}
                </h1>
                <p className="text-sm text-gray-500">
                  {session?.description || "Mengelola soal untuk sesi ini"}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Dialog open={isBankDialogOpen} onOpenChange={setIsBankDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Copy className="w-4 h-4 mr-2" />
                    Pilih dari Bank Soal
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
                  <DialogHeader>
                    <DialogTitle>Pilih Soal dari Bank Soal</DialogTitle>
                    <DialogDescription>
                      Pilih soal dari bank soal untuk ditambahkan ke sesi ini
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    {/* Filter */}
                    <div className="flex items-center space-x-4">
                      <div className="flex-1">
                        <Label htmlFor="bank-search">Cari Soal</Label>
                        <div className="relative">
                          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="bank-search"
                            placeholder="Cari berdasarkan pertanyaan atau sub kategori..."
                            value={bankSearchTerm}
                            onChange={(e) => setBankSearchTerm(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="bank-category-filter">Kategori</Label>
                        <Select value={selectedBankCategory} onValueChange={setSelectedBankCategory}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Semua</SelectItem>
                            <SelectItem value="TWK">TWK</SelectItem>
                            <SelectItem value="TIU">TIU</SelectItem>
                            <SelectItem value="TKP">TKP</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Bank Questions Table */}
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Kategori</TableHead>
                          <TableHead>Sub Kategori</TableHead>
                          <TableHead>Pertanyaan</TableHead>
                          <TableHead>Jawaban</TableHead>
                          <TableHead>Kesulitan</TableHead>
                          <TableHead>Aksi</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredBankQuestions.map((question) => (
                          <TableRow key={question.id}>
                            <TableCell>
                              <Badge className={getCategoryColor(question.category)}>
                                {question.category}
                              </Badge>
                            </TableCell>
                            <TableCell>{question.subcategory}</TableCell>
                            <TableCell className="max-w-md">
                              <div className="truncate" title={question.question_text}>
                                {question.question_text}
                              </div>
                            </TableCell>
                            <TableCell className="font-bold">{question.correct_answer}</TableCell>
                            <TableCell>
                              <Badge className={getDifficultyColor(question.difficulty)}>
                                {question.difficulty === "easy" ? "Mudah" : 
                                 question.difficulty === "medium" ? "Sedang" : "Sulit"}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleAddFromBank(question)}
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Tambah
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Soal Baru
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
                  <DialogHeader>
                    <DialogTitle>
                      {editingQuestion ? "Edit Soal" : "Tambah Soal Baru"}
                    </DialogTitle>
                    <DialogDescription>
                      {editingQuestion 
                        ? "Edit informasi soal" 
                        : "Buat soal baru untuk sesi ini"
                      }
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="category">Kategori</Label>
                          <Select
                            value={formData.category}
                            onValueChange={(value: "TWK" | "TIU" | "TKP") => 
                              setFormData({ ...formData, category: value })
                            }
                          >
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
                          <Label htmlFor="difficulty">Tingkat Kesulitan</Label>
                          <Select
                            value={formData.difficulty}
                            onValueChange={(value: "easy" | "medium" | "hard") => 
                              setFormData({ ...formData, difficulty: value })
                            }
                          >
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
                        <Label htmlFor="subcategory">Sub Kategori</Label>
                        <Input
                          id="subcategory"
                          value={formData.subcategory}
                          onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                          placeholder="Contoh: Pancasila, UUD 1945, dll"
                        />
                      </div>
                      <div>
                        <Label htmlFor="question_text">Pertanyaan</Label>
                        <Textarea
                          id="question_text"
                          value={formData.question_text}
                          onChange={(e) => setFormData({ ...formData, question_text: e.target.value })}
                          placeholder="Tulis pertanyaan di sini..."
                          rows={4}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="option_a">Opsi A</Label>
                          <Input
                            id="option_a"
                            value={formData.option_a}
                            onChange={(e) => setFormData({ ...formData, option_a: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="option_b">Opsi B</Label>
                          <Input
                            id="option_b"
                            value={formData.option_b}
                            onChange={(e) => setFormData({ ...formData, option_b: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="option_c">Opsi C</Label>
                          <Input
                            id="option_c"
                            value={formData.option_c}
                            onChange={(e) => setFormData({ ...formData, option_c: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="option_d">Opsi D</Label>
                          <Input
                            id="option_d"
                            value={formData.option_d}
                            onChange={(e) => setFormData({ ...formData, option_d: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="option_e">Opsi E</Label>
                        <Input
                          id="option_e"
                          value={formData.option_e}
                          onChange={(e) => setFormData({ ...formData, option_e: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="correct_answer">Jawaban Benar</Label>
                        <Select
                          value={formData.correct_answer}
                          onValueChange={(value: "A" | "B" | "C" | "D" | "E") => 
                            setFormData({ ...formData, correct_answer: value })
                          }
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
                        <Label htmlFor="explanation">Penjelasan</Label>
                        <Textarea
                          id="explanation"
                          value={formData.explanation}
                          onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                          placeholder="Penjelasan mengapa jawaban ini benar..."
                          rows={3}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={resetForm}>
                        Batal
                      </Button>
                      <Button type="submit">{editingQuestion ? "Update" : "Simpan"}</Button>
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
          <div className="space-y-6">
            {/* Session Info & Stats */}
            {session && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Informasi Sesi & Statistik Soal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Nama Sesi</p>
                      <p className="font-semibold">{session.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Target Total</p>
                      <p className="font-semibold">{session.question_count} soal</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Soal Saat Ini</p>
                      <p className="font-semibold">{stats.total} soal</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">TWK</p>
                      <p className="font-semibold">{stats.twk}/{session.twk_count}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">TIU</p>
                      <p className="font-semibold">{stats.tiu}/{session.tiu_count}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">TKP</p>
                      <p className="font-semibold">{stats.tkp}/{session.tkp_count}</p>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progress: {stats.total}/{session.question_count}</span>
                      <span>{Math.round((stats.total / session.question_count) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${Math.min((stats.total / session.question_count) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Filter */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-4">
                  <Label htmlFor="category-filter">Filter Kategori:</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua Kategori</SelectItem>
                      <SelectItem value="TWK">TWK</SelectItem>
                      <SelectItem value="TIU">TIU</SelectItem>
                      <SelectItem value="TKP">TKP</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="ml-auto text-sm text-gray-500">
                    Total: {filteredQuestions.length} soal
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Questions Table */}
            <Card>
              <CardHeader>
                <CardTitle>Daftar Soal dalam Sesi</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>No</TableHead>
                      <TableHead>Kategori</TableHead>
                      <TableHead>Pertanyaan</TableHead>
                      <TableHead>Jawaban Benar</TableHead>
                      <TableHead>Kesulitan</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredQuestions.map((question, index) => (
                      <TableRow key={question.id}>
                        <TableCell className="font-medium">{question.order_number}</TableCell>
                        <TableCell>
                          <Badge className={getCategoryColor(question.category)}>
                            {question.category}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-md">
                          <div className="truncate" title={question.question_text}>
                            {question.question_text}
                          </div>
                        </TableCell>
                        <TableCell className="font-bold">{question.correct_answer}</TableCell>
                        <TableCell>
                          <Badge className={getDifficultyColor(question.difficulty)}>
                            {question.difficulty === "easy" ? "Mudah" : 
                             question.difficulty === "medium" ? "Sedang" : "Sulit"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(question)}
                            >
                              <Edit className="w-4 h-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(question.id)}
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
          </div>
        )}
      </div>
    </div>
  )
}
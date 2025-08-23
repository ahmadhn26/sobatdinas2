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
import { Plus, Edit, ArrowLeft, Upload, Download, Trash2 } from "lucide-react"
import { db, Session, Question } from "@/lib/database"
import Link from "next/link"

export default function AdminQuestionsPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const resolvedParams = use(params)
  const { user } = useAuth()
  const router = useRouter()
  const [session, setSession] = useState<Session | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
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
  }, [user, router, resolvedParams.sessionId])

  const loadData = async () => {
    try {
      // Load session info
      const { data: sessionData, error: sessionError } = await db.getSessionById(resolvedParams.sessionId)
      if (sessionError) throw sessionError
      setSession(sessionData)

      // Load questions
      const { data: questionsData, error: questionsError } = await db.getQuestionsBySessionId(resolvedParams.sessionId)
      if (questionsError) throw questionsError
      setQuestions(questionsData || [])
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
        session_id: resolvedParams.sessionId,
      }

      if (editingQuestion) {
        await db.updateQuestion(editingQuestion.id, questionData)
      } else {
        await db.createQuestion(questionData)
      }
      await loadData()
      resetForm()
    } catch (error) {
      console.error("Error saving question:", error)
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
    if (confirm("Apakah Anda yakin ingin menghapus soal ini?")) {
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
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Soal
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
                <CardTitle>Daftar Soal</CardTitle>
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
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
import { Plus, Edit, ArrowLeft, Upload, Download, Trash2 } from "lucide-react"
import { db, Session, Question } from "@/lib/database"
import Link from "next/link"

export default function AdminQuestionsPage({ params }: { params: Promise<{ id: string; sessionId: string }> }) {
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

  const getQuestionStats = () => {
    const twk = questions.filter(q => q.category === "TWK").length
    const tiu = questions.filter(q => q.category === "TIU").length
    const tkp = questions.filter(q => q.category === "TKP").length
    const total = questions.length

    return { twk, tiu, tkp, total }
  }

  const filteredQuestions = selectedCategory === "all" 
    ? questions 
    : questions.filter(q => q.category === selectedCategory)

  const stats = getQuestionStats()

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
              <Link href={`/admin/paket/${resolvedParams.id}/sesi`}>
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali ke Sesi
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-blue-600">Kelola Bank Soal</h1>
                {session && <p className="text-sm text-gray-600">{session.name}</p>}
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Import Excel
              </Button>
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => resetForm()}>
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Soal
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingQuestion ? "Edit Soal" : "Tambah Soal Baru"}</DialogTitle>
                    <DialogDescription>
                      {editingQuestion ? "Update soal dalam sesi ini" : "Tambah soal baru ke dalam sesi ini"}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="category">Kategori</Label>
                          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value as any })}>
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
                          <Label htmlFor="subcategory">Sub Kategori</Label>
                          <Input
                            id="subcategory"
                            value={formData.subcategory}
                            onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                            placeholder="Contoh: Pancasila, Matematika, Integritas"
                          />
                        </div>
                        <div>
                          <Label htmlFor="difficulty">Tingkat Kesulitan</Label>
                          <Select value={formData.difficulty} onValueChange={(value) => setFormData({ ...formData, difficulty: value as any })}>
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
                      </div>
                      
                      <div>
                        <Label htmlFor="question_text">Pertanyaan</Label>
                        <Textarea
                          id="question_text"
                          value={formData.question_text}
                          onChange={(e) => setFormData({ ...formData, question_text: e.target.value })}
                          rows={3}
                          required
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
                        <Select value={formData.correct_answer} onValueChange={(value) => setFormData({ ...formData, correct_answer: value as any })}>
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
                          rows={3}
                          placeholder="Jelaskan mengapa jawaban tersebut benar..."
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
          <>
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
                      <span>Progress Soal</span>
                      <span>{stats.total}/{session.question_count} ({Math.round((stats.total / session.question_count) * 100)}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${Math.min((stats.total / session.question_count) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Filter & Questions Table */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Bank Soal</CardTitle>
                  <div className="flex space-x-2">
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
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
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">No.</TableHead>
                      <TableHead className="w-20">Kategori</TableHead>
                      <TableHead>Pertanyaan</TableHead>
                      <TableHead className="w-24">Jawaban</TableHead>
                      <TableHead className="w-24">Tingkat</TableHead>
                      <TableHead className="w-32">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredQuestions.map((question, index) => (
                      <TableRow key={question.id}>
                        <TableCell>
                          <Badge variant="outline">#{question.order_number}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getCategoryColor(question.category)}>
                            {question.category}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-md">
                          <div>
                            <div className="font-medium truncate">{question.question_text}</div>
                            {question.subcategory && (
                              <div className="text-sm text-gray-500">{question.subcategory}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{question.correct_answer}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={question.difficulty === "hard" ? "destructive" : question.difficulty === "medium" ? "default" : "secondary"}>
                            {question.difficulty === "easy" ? "Mudah" : question.difficulty === "medium" ? "Sedang" : "Sulit"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" onClick={() => handleEdit(question)}>
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleDelete(question.id)}>
                              <Trash2 className="w-4 h-4" />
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
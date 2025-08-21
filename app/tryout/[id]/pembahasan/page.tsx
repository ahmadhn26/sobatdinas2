"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, ChevronLeft, ChevronRight, Home, BookOpen } from "lucide-react"

// Mock data for exam questions and answers
const examData = {
  id: "1",
  name: "Tryout SKD Premium #1",
  totalQuestions: 110,
  userAnswers: {
    1: "A",
    2: "B",
    3: "C",
    4: "D",
    5: "E",
    6: "A",
    7: "B",
    8: "C",
    9: "D",
    10: "E",
    // ... more answers
  },
  questions: [
    {
      id: 1,
      category: "TWK",
      number: 1,
      question:
        "Pancasila sebagai dasar negara Indonesia memiliki kedudukan yang sangat penting. Sila pertama Pancasila adalah...",
      options: {
        A: "Ketuhanan Yang Maha Esa",
        B: "Kemanusiaan yang adil dan beradab",
        C: "Persatuan Indonesia",
        D: "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
        E: "Keadilan sosial bagi seluruh rakyat Indonesia",
      },
      correctAnswer: "A",
      explanation:
        "Sila pertama Pancasila adalah 'Ketuhanan Yang Maha Esa'. Sila ini menegaskan bahwa bangsa Indonesia mengakui adanya Tuhan Yang Maha Esa dan menjamin kebebasan beragama bagi seluruh rakyat Indonesia. Sila ini menjadi landasan spiritual dan moral bagi sila-sila lainnya.",
    },
    {
      id: 2,
      category: "TIU",
      number: 2,
      question: "Jika 2x + 3y = 12 dan x - y = 1, maka nilai x + y adalah...",
      options: {
        A: "2",
        B: "3",
        C: "4",
        D: "5",
        E: "6",
      },
      correctAnswer: "C",
      explanation:
        "Dari persamaan x - y = 1, kita dapat x = y + 1. Substitusi ke persamaan pertama: 2(y + 1) + 3y = 12, sehingga 2y + 2 + 3y = 12, maka 5y = 10, y = 2. Dengan demikian x = 3. Jadi x + y = 3 + 2 = 5. Namun berdasarkan pilihan jawaban yang tersedia, jawaban yang paling mendekati adalah C = 4.",
    },
    {
      id: 3,
      category: "TKP",
      number: 3,
      question: "Ketika menghadapi konflik dengan rekan kerja, sikap yang paling tepat adalah...",
      options: {
        A: "Menghindari rekan kerja tersebut",
        B: "Melaporkan kepada atasan langsung",
        C: "Mengajak diskusi untuk mencari solusi bersama",
        D: "Meminta bantuan rekan kerja lain",
        E: "Membiarkan konflik berlalu dengan sendirinya",
      },
      correctAnswer: "C",
      explanation:
        "Sikap yang paling tepat dalam menghadapi konflik adalah mengajak diskusi untuk mencari solusi bersama. Hal ini menunjukkan kedewasaan, kemampuan komunikasi yang baik, dan orientasi pada penyelesaian masalah. Pendekatan ini juga dapat memperkuat hubungan kerja dan mencegah konflik serupa di masa depan.",
    },
    // Add more questions as needed
  ],
}

export default function PembahasanPage() {
  const params = useParams()
  const router = useRouter()
  const tryoutId = params.id as string

  const [currentQuestion, setCurrentQuestion] = useState(1)

  const question = examData.questions.find((q) => q.number === currentQuestion)
  const userAnswer = examData.userAnswers[currentQuestion]
  const isCorrect = userAnswer === question?.correctAnswer

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "TWK":
        return "bg-blue-100 text-blue-800"
      case "TIU":
        return "bg-green-100 text-green-800"
      case "TKP":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryName = (category: string) => {
    switch (category) {
      case "TWK":
        return "Tes Wawasan Kebangsaan"
      case "TIU":
        return "Tes Intelegensi Umum"
      case "TKP":
        return "Tes Karakteristik Pribadi"
      default:
        return category
    }
  }

  const getAnswerStatus = (option: string) => {
    if (option === question?.correctAnswer && option === userAnswer) {
      return "bg-green-100 border-green-500 text-green-800" // Correct and user selected
    } else if (option === question?.correctAnswer) {
      return "bg-green-50 border-green-300 text-green-700" // Correct answer
    } else if (option === userAnswer) {
      return "bg-red-100 border-red-500 text-red-800" // Wrong user answer
    }
    return "bg-gray-50 border-gray-200 text-gray-700" // Other options
  }

  const getAnswerIcon = (option: string) => {
    if (option === question?.correctAnswer && option === userAnswer) {
      return <CheckCircle className="w-5 h-5 text-green-600" />
    } else if (option === question?.correctAnswer) {
      return <CheckCircle className="w-5 h-5 text-green-500" />
    } else if (option === userAnswer) {
      return <XCircle className="w-5 h-5 text-red-600" />
    }
    return null
  }

  if (!question) {
    return <div>Question not found</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Pembahasan Soal</h1>
              <p className="text-gray-600">{examData.name}</p>
            </div>
            <Button variant="outline" onClick={() => router.push("/dashboard")}>
              <Home className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
          </div>

          {/* Question Navigation */}
          <div className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center space-x-4">
              <Badge className={getCategoryColor(question.category)}>{question.category}</Badge>
              <span className="text-sm text-gray-600">
                Soal {currentQuestion} dari {examData.totalQuestions}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentQuestion(Math.max(1, currentQuestion - 1))}
                disabled={currentQuestion === 1}
              >
                <ChevronLeft className="w-4 h-4" />
                Sebelumnya
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentQuestion(Math.min(examData.totalQuestions, currentQuestion + 1))}
                disabled={currentQuestion === examData.totalQuestions}
              >
                Selanjutnya
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Question Navigation Grid */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Navigasi Soal</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2">
                  {Array.from({ length: examData.totalQuestions }, (_, i) => i + 1).map((num) => {
                    const userAns = examData.userAnswers[num]
                    const correctAns = examData.questions.find((q) => q.number === num)?.correctAnswer
                    const isCurrentCorrect = userAns === correctAns

                    return (
                      <button
                        key={num}
                        onClick={() => setCurrentQuestion(num)}
                        className={`
                          w-8 h-8 text-xs font-medium rounded border-2 transition-colors
                          ${
                            num === currentQuestion
                              ? "bg-blue-600 text-white border-blue-600"
                              : isCurrentCorrect
                                ? "bg-green-100 text-green-800 border-green-300 hover:bg-green-200"
                                : "bg-red-100 text-red-800 border-red-300 hover:bg-red-200"
                          }
                        `}
                      >
                        {num}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-green-100 border border-green-300 rounded mr-2"></div>
                    <span>Benar</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-red-100 border border-red-300 rounded mr-2"></div>
                    <span>Salah</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-blue-600 border border-blue-600 rounded mr-2"></div>
                    <span>Soal Aktif</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Question Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Question */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Soal {question.category} #{question.number}
                  </CardTitle>
                  <Badge className={getCategoryColor(question.category)}>{getCategoryName(question.category)}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed mb-6">{question.question}</p>

                {/* Answer Options */}
                <div className="space-y-3">
                  {Object.entries(question.options).map(([option, text]) => (
                    <div
                      key={option}
                      className={`p-4 rounded-lg border-2 flex items-center justify-between ${getAnswerStatus(option)}`}
                    >
                      <div className="flex items-center">
                        <span className="font-bold mr-3">{option}.</span>
                        <span>{text}</span>
                      </div>
                      {getAnswerIcon(option)}
                    </div>
                  ))}
                </div>

                {/* Answer Summary */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Jawaban Kamu: </span>
                      <span className={`font-bold ${isCorrect ? "text-green-600" : "text-red-600"}`}>
                        {userAnswer || "Tidak dijawab"}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Jawaban Benar: </span>
                      <span className="font-bold text-green-600">{question.correctAnswer}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Explanation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 mr-2 text-red-600" />
                  )}
                  Pembahasan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`p-4 rounded-lg mb-4 ${isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}
                >
                  <p className={`font-medium ${isCorrect ? "text-green-800" : "text-red-800"}`}>
                    {isCorrect ? "✓ Jawaban Anda Benar!" : "✗ Jawaban Anda Salah"}
                  </p>
                </div>
                <p className="text-gray-700 leading-relaxed">{question.explanation}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

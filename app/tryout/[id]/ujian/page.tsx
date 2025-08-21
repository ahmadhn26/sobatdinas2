"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Clock, AlertTriangle, CheckCircle } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Sample questions data
const sampleQuestions = [
  {
    id: 1,
    category: "TWK",
    number: 1,
    question:
      "Pancasila sebagai dasar negara Indonesia memiliki kedudukan yang sangat penting. Sila pertama Pancasila adalah...",
    options: [
      "Ketuhanan Yang Maha Esa",
      "Kemanusiaan yang adil dan beradab",
      "Persatuan Indonesia",
      "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
      "Keadilan sosial bagi seluruh rakyat Indonesia",
    ],
    correctAnswer: 0,
  },
  {
    id: 2,
    category: "TWK",
    number: 2,
    question: "UUD 1945 mengalami beberapa kali perubahan. Perubahan pertama UUD 1945 dilakukan pada tahun...",
    options: ["1998", "1999", "2000", "2001", "2002"],
    correctAnswer: 1,
  },
  // Add more sample questions for demonstration
  ...Array.from({ length: 108 }, (_, i) => ({
    id: i + 3,
    category: i < 28 ? "TWK" : i < 63 ? "TIU" : "TKP",
    number: i + 3,
    question: `Contoh soal ${i + 3} untuk kategori ${i < 28 ? "TWK" : i < 63 ? "TIU" : "TKP"}. Ini adalah pertanyaan sample untuk demonstrasi sistem ujian online.`,
    options: [
      "Pilihan A - Jawaban pertama",
      "Pilihan B - Jawaban kedua",
      "Pilihan C - Jawaban ketiga",
      "Pilihan D - Jawaban keempat",
      "Pilihan E - Jawaban kelima",
    ],
    correctAnswer: Math.floor(Math.random() * 5),
  })),
]

export default function ExamPage({ params }: { params: { id: string } }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<{ [key: number]: number }>({})
  const [doubtfulQuestions, setDoubtfulQuestions] = useState<Set<number>>(new Set())
  const [timeLeft, setTimeLeft] = useState(100 * 60) // 100 minutes in seconds
  const [showEndDialog, setShowEndDialog] = useState(false)

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Auto submit when time is up
          handleSubmitExam()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Format time display
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  // Get question status for navigation
  const getQuestionStatus = (questionIndex: number) => {
    if (questionIndex === currentQuestion) return "active"
    if (answers[questionIndex] !== undefined) return "answered"
    if (doubtfulQuestions.has(questionIndex)) return "doubtful"
    return "unanswered"
  }

  // Handle answer selection
  const handleAnswerSelect = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: optionIndex,
    }))
  }

  // Handle doubtful checkbox
  const handleDoubtfulToggle = (checked: boolean) => {
    setDoubtfulQuestions((prev) => {
      const newSet = new Set(prev)
      if (checked) {
        newSet.add(currentQuestion)
      } else {
        newSet.delete(currentQuestion)
      }
      return newSet
    })
  }

  // Navigation functions
  const goToQuestion = (questionIndex: number) => {
    setCurrentQuestion(questionIndex)
  }

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const goToNext = () => {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  // Submit exam
  const handleSubmitExam = () => {
    // Here you would typically send the answers to your backend
    console.log("Submitting exam with answers:", answers)
    // Redirect to results page
    window.location.href = `/tryout/${params.id}/hasil`
  }

  const currentQ = sampleQuestions[currentQuestion]
  const answeredCount = Object.keys(answers).length
  const doubtfulCount = doubtfulQuestions.size

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">SD</span>
              </div>
              <span className="font-bold text-xl text-blue-900">Sobat Dinas</span>
              <Badge variant="outline" className="ml-4">
                Tryout SKD #{params.id}
              </Badge>
            </div>

            <div className="flex items-center space-x-4">
              <div
                className={`flex items-center space-x-2 px-3 py-1 rounded-lg ${timeLeft < 300 ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}`}
              >
                <Clock className="h-4 w-4" />
                <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Content - Question Area */}
          <div className="w-full lg:flex-1">
            <Card className="h-fit">
              <CardContent className="p-4 sm:p-6">
                {/* Question Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-2">
                  <div className="flex items-center space-x-3">
                    <Badge
                      variant="outline"
                      className={`text-xs sm:text-sm ${
                        currentQ.category === "TWK"
                          ? "bg-blue-50 text-blue-700 border-blue-300"
                          : currentQ.category === "TIU"
                            ? "bg-green-50 text-green-700 border-green-300"
                            : "bg-purple-50 text-purple-700 border-purple-300"
                      }`}
                    >
                      Soal {currentQ.category} #{currentQ.number}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-500">
                    {currentQuestion + 1} dari {sampleQuestions.length}
                  </div>
                </div>

                {/* Question */}
                <div className="mb-6 sm:mb-8">
                  <p className="text-base sm:text-lg leading-relaxed text-gray-800">{currentQ.question}</p>
                </div>

                {/* Answer Options */}
                <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                  {currentQ.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      className={`w-full text-left p-3 sm:p-4 rounded-lg border-2 transition-all hover:border-blue-300 ${
                        answers[currentQuestion] === index
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5 ${
                            answers[currentQuestion] === index
                              ? "border-blue-500 bg-blue-500 text-white"
                              : "border-gray-400 text-gray-600"
                          }`}
                        >
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span className="text-sm sm:text-base text-gray-800 leading-relaxed">{option}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Navigation and Doubtful */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 sm:pt-6 border-t gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="doubtful"
                      checked={doubtfulQuestions.has(currentQuestion)}
                      onCheckedChange={handleDoubtfulToggle}
                    />
                    <label htmlFor="doubtful" className="text-sm text-gray-600 cursor-pointer">
                      Ragu-ragu
                    </label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      onClick={goToPrevious}
                      disabled={currentQuestion === 0}
                      size="sm"
                      className="flex-1 sm:flex-none bg-transparent"
                    >
                      Sebelumnya
                    </Button>
                    <Button
                      onClick={goToNext}
                      disabled={currentQuestion === sampleQuestions.length - 1}
                      size="sm"
                      className="flex-1 sm:flex-none"
                    >
                      Selanjutnya
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Navigation */}
          <div className="w-full lg:w-80 space-y-4 lg:space-y-6">
            {/* Timer Card */}
            <Card className={`${timeLeft < 300 ? "border-red-300 bg-red-50" : "border-blue-300 bg-blue-50"}`}>
              <CardContent className="p-3 sm:p-4">
                <div className="text-center">
                  <div
                    className={`text-2xl sm:text-3xl font-mono font-bold ${timeLeft < 300 ? "text-red-700" : "text-blue-700"}`}
                  >
                    {formatTime(timeLeft)}
                  </div>
                  <div className={`text-xs sm:text-sm ${timeLeft < 300 ? "text-red-600" : "text-blue-600"}`}>
                    Waktu tersisa
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Progress Summary */}
            <Card>
              <CardContent className="p-3 sm:p-4">
                <h3 className="font-semibold mb-3 text-sm sm:text-base">Progress Pengerjaan</h3>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span>Dijawab:</span>
                    <span className="font-semibold text-green-600">{answeredCount}/110</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ragu-ragu:</span>
                    <span className="font-semibold text-yellow-600">{doubtfulCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Belum dijawab:</span>
                    <span className="font-semibold text-gray-600">{110 - answeredCount}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Question Navigation Grid */}
            <Card>
              <CardContent className="p-3 sm:p-4">
                <h3 className="font-semibold mb-3 text-sm sm:text-base">Navigasi Soal</h3>
                <div className="grid grid-cols-8 sm:grid-cols-10 lg:grid-cols-5 gap-1 sm:gap-2 mb-4">
                  {sampleQuestions.map((_, index) => {
                    const status = getQuestionStatus(index)
                    return (
                      <button
                        key={index}
                        onClick={() => goToQuestion(index)}
                        className={`w-8 h-8 sm:w-10 sm:h-10 text-xs sm:text-sm font-semibold rounded-lg border-2 transition-all ${
                          status === "active"
                            ? "border-red-500 bg-red-500 text-white"
                            : status === "answered"
                              ? "border-green-500 bg-green-500 text-white"
                              : status === "doubtful"
                                ? "border-yellow-500 bg-yellow-500 text-white"
                                : "border-gray-300 bg-white text-gray-700 hover:border-blue-300"
                        }`}
                      >
                        {index + 1}
                      </button>
                    )
                  })}
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded"></div>
                    <span>Dijawab</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 bg-yellow-500 rounded"></div>
                    <span>Ragu-ragu</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 bg-red-500 rounded"></div>
                    <span>Aktif</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 bg-white border-2 border-gray-300 rounded"></div>
                    <span>Belum dijawab</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* End Exam Button */}
            <Card className="border-orange-300 bg-orange-50">
              <CardContent className="p-3 sm:p-4">
                <Button
                  variant="destructive"
                  className="w-full text-sm sm:text-base"
                  onClick={() => setShowEndDialog(true)}
                  size="sm"
                >
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Akhiri Ujian
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* End Exam Confirmation Dialog */}
      <Dialog open={showEndDialog} onOpenChange={setShowEndDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              <span>Konfirmasi Akhiri Ujian</span>
            </DialogTitle>
            <DialogDescription className="text-left space-y-2">
              <p>Apakah Anda yakin ingin mengakhiri ujian?</p>
              <div className="bg-gray-50 p-3 rounded-lg text-sm">
                <div className="flex justify-between mb-1">
                  <span>Soal dijawab:</span>
                  <span className="font-semibold">{answeredCount}/110</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span>Soal ragu-ragu:</span>
                  <span className="font-semibold">{doubtfulCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Waktu tersisa:</span>
                  <span className="font-semibold">{formatTime(timeLeft)}</span>
                </div>
              </div>
              <p className="text-red-600 text-sm">
                ⚠️ Setelah mengakhiri ujian, Anda tidak dapat mengubah jawaban lagi.
              </p>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowEndDialog(false)} className="w-full sm:w-auto">
              Batal
            </Button>
            <Button variant="destructive" onClick={handleSubmitExam} className="w-full sm:w-auto">
              <CheckCircle className="h-4 w-4 mr-2" />
              Ya, Akhiri Ujian
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

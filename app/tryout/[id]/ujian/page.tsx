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

interface Question {
  id: number
  category: string
  number: number
  question_text: string
  options: {
    A: string
    B: string
    C: string
    D: string
    E: string
  }
  difficulty: string
  subcategory: string
}

interface SessionInfo {
  sessionId: string
  sessionName: string
  totalQuestions: number
  categories: {
    TWK: number
    TIU: number
    TKP: number
  }
}

export default function UjianPage({ params }: { params: { id: string } }) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [sessionInfo, setSessionInfo] = useState<SessionInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<{ [key: number]: string }>({})
  const [flagged, setFlagged] = useState<Set<number>>(new Set())
  const [timeLeft, setTimeLeft] = useState(6000) // Will be set from session data
  const [showSubmitDialog, setShowSubmitDialog] = useState(false)
  const [showWarningDialog, setShowWarningDialog] = useState(false)

  // Fetch questions on component mount
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch(`/api/tryout/${params.id}/questions`)
        if (!response.ok) {
          throw new Error('Gagal mengambil soal ujian')
        }
        const data = await response.json()
        setQuestions(data.questions || [])
        setSessionInfo({
          sessionId: data.sessionId,
          sessionName: data.sessionName,
          totalQuestions: data.totalQuestions,
          categories: data.categories
        })
        // Set timer to 100 minutes (6000 seconds)
        setTimeLeft(100 * 60)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
      } finally {
        setLoading(false)
      }
    }

    fetchQuestions()
  }, [params.id])

  // Timer effect
  useEffect(() => {
    if (loading || error) return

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
  }, [loading, error])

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
    if (flagged.has(questionIndex)) return "doubtful"
    return "unanswered"
  }

  // Handle answer selection
  const handleAnswerSelect = (option: string) => {
    setAnswers({ ...answers, [currentQuestion]: option })
  }

  // Handle flag/unflag question
  const handleToggleFlag = () => {
    const newFlagged = new Set(flagged)
    if (flagged.has(currentQuestion)) {
      newFlagged.delete(currentQuestion)
    } else {
      newFlagged.add(currentQuestion)
    }
    setFlagged(newFlagged)
  }

  // Navigate to next question
  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  // Navigate to previous question
  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  // Jump to specific question
  const handleQuestionJump = (questionIndex: number) => {
    setCurrentQuestion(questionIndex)
  }

  // Handle exam submission
  const handleSubmitExam = async () => {
    try {
      // Here you would submit the answers to the API
      const response = await fetch(`/api/tryout/${params.id}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          answers,
          timeSpent: 6000 - timeLeft,
          userId: 1 // This should come from auth context
        })
      })

      if (response.ok) {
        // Redirect to results page
        window.location.href = `/tryout/${params.id}/hasil`
      } else {
        throw new Error('Gagal menyimpan jawaban')
      }
    } catch (error) {
      console.error('Submit error:', error)
      alert('Terjadi kesalahan saat menyimpan jawaban. Silakan coba lagi.')
    }
  }

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat soal ujian...</p>
        </div>
      </div>
    )
  }

  // Show error state
  if (error || questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">{error || 'Tidak ada soal tersedia'}</div>
          <Button onClick={() => window.history.back()}>
            Kembali
          </Button>
        </div>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]
  const answeredCount = Object.keys(answers).length
  const flaggedCount = flagged.size

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-lg font-semibold text-blue-900">
                {sessionInfo?.sessionName || 'Ujian Tryout'}
              </h1>
              <Badge variant="outline">
                Soal {currentQ?.number} dari {questions.length}
              </Badge>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="h-4 w-4 text-orange-500" />
                <span className="font-mono text-orange-600">{formatTime(timeLeft)}</span>
              </div>
              
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setShowSubmitDialog(true)}
              >
                Selesai Ujian
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-4">
          {/* Question Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-4">
                <div className="space-y-4">
                  {/* Progress Summary */}
                  <div className="text-sm space-y-2">
                    <div className="flex justify-between">
                      <span>Dijawab:</span>
                      <span className="font-medium text-green-600">{answeredCount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Ragu-ragu:</span>
                      <span className="font-medium text-orange-600">{flaggedCount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Belum dijawab:</span>
                      <span className="font-medium text-gray-600">
                        {questions.length - answeredCount}
                      </span>
                    </div>
                  </div>

                  {/* Question Grid */}
                  <div className="border-t pt-4">
                    <h4 className="text-sm font-medium mb-3">Navigasi Soal</h4>
                    <div className="grid grid-cols-5 gap-2">
                      {questions.map((_, index) => {
                        const status = getQuestionStatus(index)
                        return (
                          <button
                            key={index}
                            onClick={() => handleQuestionJump(index)}
                            className={`
                              w-8 h-8 text-xs rounded flex items-center justify-center font-medium
                              ${status === "active" ? "bg-blue-600 text-white" : ""}
                              ${status === "answered" ? "bg-green-100 text-green-700 border border-green-300" : ""}
                              ${status === "doubtful" ? "bg-orange-100 text-orange-700 border border-orange-300" : ""}
                              ${status === "unanswered" ? "bg-gray-100 text-gray-600 border" : ""}
                              hover:opacity-80 transition-opacity
                            `}
                          >
                            {index + 1}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Category Legend */}
                  <div className="border-t pt-4 text-xs space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-100 border border-blue-300 rounded"></div>
                      <span>TWK (1-{sessionInfo?.categories.TWK})</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-100 border border-green-300 rounded"></div>
                      <span>TIU ({(sessionInfo?.categories.TWK || 0) + 1}-{(sessionInfo?.categories.TWK || 0) + (sessionInfo?.categories.TIU || 0)})</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-purple-100 border border-purple-300 rounded"></div>
                      <span>TKP ({(sessionInfo?.categories.TWK || 0) + (sessionInfo?.categories.TIU || 0) + 1}-{sessionInfo?.totalQuestions})</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Question Area */}
          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-6">
                {/* Question Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <Badge 
                      variant="outline"
                      className={`
                        ${currentQ?.category === 'TWK' ? 'bg-blue-50 text-blue-700 border-blue-300' : ''}
                        ${currentQ?.category === 'TIU' ? 'bg-green-50 text-green-700 border-green-300' : ''}
                        ${currentQ?.category === 'TKP' ? 'bg-purple-50 text-purple-700 border-purple-300' : ''}
                      `}
                    >
                      {currentQ?.category}
                    </Badge>
                    <span className="text-sm text-gray-600">
                      {currentQ?.subcategory}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {currentQ?.difficulty}
                    </Badge>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="flag-question"
                      checked={flagged.has(currentQuestion)}
                      onCheckedChange={handleToggleFlag}
                    />
                    <label htmlFor="flag-question" className="text-sm text-gray-600">
                      Ragu-ragu
                    </label>
                  </div>
                </div>

                {/* Question */}
                <div className="mb-8">
                  <h2 className="text-lg leading-relaxed mb-6">
                    <span className="font-medium text-gray-800">
                      {currentQ?.number}. {currentQ?.question_text}
                    </span>
                  </h2>

                  {/* Answer Options */}
                  <div className="space-y-3">
                    {Object.entries(currentQ?.options || {}).map(([key, option]) => (
                      <label
                        key={key}
                        className={`
                          flex items-start space-x-3 p-4 rounded-lg border cursor-pointer transition-colors
                          ${answers[currentQuestion] === key
                            ? "bg-blue-50 border-blue-300 text-blue-900"
                            : "bg-white border-gray-200 hover:bg-gray-50"
                          }
                        `}
                      >
                        <input
                          type="radio"
                          name={`question-${currentQ?.id}`}
                          value={key}
                          checked={answers[currentQuestion] === key}
                          onChange={() => handleAnswerSelect(key)}
                          className="mt-1 text-blue-600"
                        />
                        <div className="flex-1">
                          <div className="font-medium mb-1">{key}.</div>
                          <div className="text-gray-700 leading-relaxed">{option}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentQuestion === 0}
                  >
                    Sebelumnya
                  </Button>

                  <div className="flex space-x-2">
                    {currentQuestion === questions.length - 1 ? (
                      <Button
                        onClick={() => setShowSubmitDialog(true)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Selesai Ujian
                      </Button>
                    ) : (
                      <Button onClick={handleNext}>
                        Selanjutnya
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              <span>Konfirmasi Selesai Ujian</span>
            </DialogTitle>
            <DialogDescription className="text-left space-y-2">
              <p>Apakah Anda yakin ingin menyelesaikan ujian?</p>
              <div className="bg-gray-50 p-3 rounded text-sm">
                <div className="grid grid-cols-2 gap-2">
                  <div>Soal dijawab: <strong>{answeredCount}</strong></div>
                  <div>Soal ragu-ragu: <strong>{flaggedCount}</strong></div>
                  <div>Belum dijawab: <strong>{questions.length - answeredCount}</strong></div>
                  <div>Waktu tersisa: <strong>{formatTime(timeLeft)}</strong></div>
                </div>
              </div>
              <p className="text-orange-600 font-medium">
                Setelah dikonfirmasi, Anda tidak dapat mengubah jawaban lagi.
              </p>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setShowSubmitDialog(false)}
              className="w-full sm:w-auto"
            >
              Batal
            </Button>
            <Button
              onClick={handleSubmitExam}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700"
            >
              Ya, Selesaikan Ujian
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
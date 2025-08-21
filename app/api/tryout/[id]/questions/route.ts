import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sessionId = params.id

    // Verify session exists and is active
    const sessionCheck = await query(`
      SELECT id, name FROM tryout_sessions 
      WHERE id = ? AND status = 'active'
    `, [sessionId])

    if (sessionCheck.length === 0) {
      return NextResponse.json({ error: "Tryout session not found" }, { status: 404 })
    }

    // Get questions for this session
    const questions = await query(`
      SELECT 
        id,
        category,
        subcategory,
        question_text,
        option_a,
        option_b,
        option_c,
        option_d,
        option_e,
        difficulty
      FROM questions 
      WHERE session_id = ?
      ORDER BY 
        CASE category 
          WHEN 'TWK' THEN 1 
          WHEN 'TIU' THEN 2 
          WHEN 'TKP' THEN 3 
        END,
        id
    `, [sessionId])

    // Group questions by category for better organization
    const groupedQuestions = {
      TWK: questions.filter((q: any) => q.category === 'TWK'),
      TIU: questions.filter((q: any) => q.category === 'TIU'),
      TKP: questions.filter((q: any) => q.category === 'TKP')
    }

    // Flatten back to array with proper numbering
    const numberedQuestions = []
    let questionNumber = 1

    // Add TWK questions first
    groupedQuestions.TWK.forEach((question: any) => {
      numberedQuestions.push({
        ...question,
        number: questionNumber++,
        options: {
          A: question.option_a,
          B: question.option_b,
          C: question.option_c,
          D: question.option_d,
          E: question.option_e
        }
      })
    })

    // Add TIU questions
    groupedQuestions.TIU.forEach((question: any) => {
      numberedQuestions.push({
        ...question,
        number: questionNumber++,
        options: {
          A: question.option_a,
          B: question.option_b,
          C: question.option_c,
          D: question.option_d,
          E: question.option_e
        }
      })
    })

    // Add TKP questions
    groupedQuestions.TKP.forEach((question: any) => {
      numberedQuestions.push({
        ...question,
        number: questionNumber++,
        options: {
          A: question.option_a,
          B: question.option_b,
          C: question.option_c,
          D: question.option_d,
          E: question.option_e
        }
      })
    })

    return NextResponse.json({
      sessionId: sessionId,
      sessionName: sessionCheck[0].name,
      questions: numberedQuestions,
      totalQuestions: numberedQuestions.length,
      categories: {
        TWK: groupedQuestions.TWK.length,
        TIU: groupedQuestions.TIU.length,
        TKP: groupedQuestions.TKP.length
      }
    })
  } catch (error) {
    console.error("Get questions error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
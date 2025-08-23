import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get("session_id")

    let sql = "SELECT * FROM questions"
    const params: any[] = []

    if (sessionId && sessionId !== "all") {
      sql += " WHERE session_id = ?"
      params.push(sessionId)
    }

    sql += " ORDER BY created_at DESC"

    const questions = await query(sql, params)
    return NextResponse.json(questions)
  } catch (error) {
    console.error("Error fetching questions:", error)
    return NextResponse.json({ error: "Failed to fetch questions" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const {
      category,
      subcategory,
      question_text,
      difficulty,
      option_a,
      option_b,
      option_c,
      option_d,
      option_e,
      correct_answer,
      explanation,
      session_id, // Changed from package_id to session_id
    } = await request.json()

    const result = await query(
      "INSERT INTO questions (question_text, category, subcategory, difficulty, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, session_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())",
      [
        question_text,
        category,
        subcategory,
        difficulty,
        option_a,
        option_b,
        option_c,
        option_d,
        option_e,
        correct_answer,
        explanation,
        session_id || null, // Handle null session_id for general questions
      ],
    )

    return NextResponse.json({ success: true, id: result.insertId })
  } catch (error) {
    console.error("Error creating question:", error)
    return NextResponse.json({ error: "Failed to create question" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const {
      id,
      category,
      subcategory,
      question_text,
      difficulty,
      option_a,
      option_b,
      option_c,
      option_d,
      option_e,
      correct_answer,
      explanation,
      session_id, // Changed from package_id to session_id
    } = await request.json()

    await query(
      "UPDATE questions SET question_text = ?, category = ?, subcategory = ?, difficulty = ?, option_a = ?, option_b = ?, option_c = ?, option_d = ?, option_e = ?, correct_answer = ?, explanation = ?, session_id = ? WHERE id = ?",
      [
        question_text,
        category,
        subcategory,
        difficulty,
        option_a,
        option_b,
        option_c,
        option_d,
        option_e,
        correct_answer,
        explanation,
        session_id || null, // Handle null session_id for general questions
        id,
      ],
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating question:", error)
    return NextResponse.json({ error: "Failed to update question" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json()

    await query("DELETE FROM questions WHERE id = ?", [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting question:", error)
    return NextResponse.json({ error: "Failed to delete question" }, { status: 500 })
  }
}

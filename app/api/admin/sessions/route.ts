import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const sessions = await query(`
      SELECT s.*, 
             COUNT(q.id) as questions_count
      FROM sessions s
      LEFT JOIN questions q ON s.id = q.session_id
      WHERE s.status != 'deleted'
      GROUP BY s.id
      ORDER BY s.order_number ASC
    `)
    
    return NextResponse.json(sessions)
  } catch (error) {
    console.error("Error fetching sessions:", error)
    return NextResponse.json(
      { error: "Failed to fetch sessions" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      description,
      duration_minutes,
      question_count,
      twk_count,
      tiu_count,
      tkp_count,
      order_number,
      status
    } = body

    // Buat sesi independen dengan package_id NULL
    const result = await query(
      `INSERT INTO sessions (package_id, name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number, status) 
       VALUES (NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number, status]
    )

    return NextResponse.json({ success: true, id: result.insertId })
  } catch (error) {
    console.error("Error creating session:", error)
    return NextResponse.json(
      { error: "Failed to create session" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      id,
      name,
      description,
      duration_minutes,
      question_count,
      twk_count,
      tiu_count,
      tkp_count,
      order_number,
      status
    } = body

    await query(
      `UPDATE sessions 
       SET name = ?, description = ?, duration_minutes = ?, question_count = ?, 
           twk_count = ?, tiu_count = ?, tkp_count = ?, order_number = ?, status = ?
       WHERE id = ?`,
      [name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number, status, id]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating session:", error)
    return NextResponse.json(
      { error: "Failed to update session" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json()

    await query("UPDATE sessions SET status = 'deleted' WHERE id = ?", [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting session:", error)
    return NextResponse.json({ error: "Failed to delete session" }, { status: 500 })
  }
}

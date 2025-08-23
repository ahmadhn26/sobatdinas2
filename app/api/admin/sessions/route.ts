import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const packageId = searchParams.get('package_id')
    
    let sql = "SELECT s.*, p.name as package_name FROM sessions s LEFT JOIN packages p ON s.package_id = p.id"
    const params: any[] = []
    
    if (packageId) {
      sql += " WHERE s.package_id = ?"
      params.push(packageId)
    }
    
    sql += " ORDER BY s.created_at DESC"
    
    const sessions = await query(sql, params)
    return NextResponse.json(sessions)
  } catch (error) {
    console.error("Error fetching sessions:", error)
    return NextResponse.json({ error: "Failed to fetch sessions" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { package_id, name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number, status } = await request.json()

    const result = await query(
      "INSERT INTO sessions (package_id, name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [package_id, name, description, duration_minutes || 100, question_count || 110, twk_count || 30, tiu_count || 35, tkp_count || 45, order_number || 1, status || "active"],
    )

    return NextResponse.json({ success: true, id: result.insertId })
  } catch (error) {
    console.error("Error creating session:", error)
    return NextResponse.json({ error: "Failed to create session" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { id, name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number, status } = await request.json()

    await query(
      "UPDATE sessions SET name = ?, description = ?, duration_minutes = ?, question_count = ?, twk_count = ?, tiu_count = ?, tkp_count = ?, order_number = ?, status = ? WHERE id = ?",
      [name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number, status, id],
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating session:", error)
    return NextResponse.json({ error: "Failed to update session" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json()

    await query("UPDATE sessions SET status = 'inactive' WHERE id = ?", [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting session:", error)
    return NextResponse.json({ error: "Failed to delete session" }, { status: 500 })
  }
}

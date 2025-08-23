import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET(request: Request, { params }: { params: { packageId: string } }) {
  try {
    const sessions = await query(`
      SELECT s.*, p.name as package_name 
      FROM sessions s 
      LEFT JOIN packages p ON s.package_id = p.id 
      WHERE s.package_id = ? 
      ORDER BY s.order_number ASC
    `, [params.packageId])
    
    return NextResponse.json(sessions)
  } catch (error) {
    console.error("Error fetching sessions:", error)
    return NextResponse.json({ error: "Failed to fetch sessions" }, { status: 500 })
  }
}

export async function POST(request: Request, { params }: { params: { packageId: string } }) {
  try {
    const { name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number, status } = await request.json()

    const result = await query(
      "INSERT INTO sessions (package_id, name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [params.packageId, name, description, duration_minutes || 100, question_count || 110, twk_count || 30, tiu_count || 35, tkp_count || 45, order_number || 1, status || "active"]
    )

    return NextResponse.json({ success: true, id: result.insertId })
  } catch (error) {
    console.error("Error creating session:", error)
    return NextResponse.json({ error: "Failed to create session" }, { status: 500 })
  }
}
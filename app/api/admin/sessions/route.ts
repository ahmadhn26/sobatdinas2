import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const sessions = await query("SELECT * FROM tryout_sessions ORDER BY created_at DESC")
    return NextResponse.json(sessions)
  } catch (error) {
    console.error("Error fetching sessions:", error)
    return NextResponse.json({ error: "Failed to fetch sessions" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { nama, deskripsi, durasi, twkCount, tiuCount, tkpCount, status } = await request.json()

    const result = await query(
      "INSERT INTO tryout_sessions (name, description, duration_minutes, twk_count, tiu_count, tkp_count, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [nama, deskripsi, durasi || 100, twkCount || 30, tiuCount || 35, tkpCount || 45, status || "active"],
    )

    return NextResponse.json({ success: true, id: result.insertId })
  } catch (error) {
    console.error("Error creating session:", error)
    return NextResponse.json({ error: "Failed to create session" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { id, nama, deskripsi, durasi, twkCount, tiuCount, tkpCount, status } = await request.json()

    await query(
      "UPDATE tryout_sessions SET name = ?, description = ?, duration_minutes = ?, twk_count = ?, tiu_count = ?, tkp_count = ?, status = ? WHERE id = ?",
      [nama, deskripsi, durasi, twkCount, tiuCount, tkpCount, status, id],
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

    await query("DELETE FROM tryout_sessions WHERE id = ?", [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting session:", error)
    return NextResponse.json({ error: "Failed to delete session" }, { status: 500 })
  }
}

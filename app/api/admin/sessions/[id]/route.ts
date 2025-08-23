import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sessionId = params.id

    // Soft delete - set status to deleted instead of actually deleting
    await query(
      "UPDATE sessions SET status = 'deleted' WHERE id = ?",
      [sessionId]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting session:", error)
    return NextResponse.json(
      { error: "Failed to delete session" },
      { status: 500 }
    )
  }
}
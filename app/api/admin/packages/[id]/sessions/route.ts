import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const packageId = params.id

    const sessions = await query(`
      SELECT 
        s.*,
        ps.order_number as package_order
      FROM sessions s
      INNER JOIN package_sessions ps ON s.id = ps.session_id
      WHERE ps.package_id = ? AND s.status = 'active'
      ORDER BY ps.order_number ASC
    `, [packageId])

    return NextResponse.json(sessions)
  } catch (error) {
    console.error("Error fetching package sessions:", error)
    return NextResponse.json(
      { error: "Failed to fetch package sessions" },
      { status: 500 }
    )
  }
}
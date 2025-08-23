import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const packages = await query("SELECT * FROM packages ORDER BY created_at DESC")
    return NextResponse.json(packages)
  } catch (error) {
    console.error("Error fetching packages:", error)
    return NextResponse.json({ error: "Failed to fetch packages" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { name, price, discount_price, features, status } = await request.json()

    const validStatus = status === "inactive" ? "inactive" : "active"

    const featuresString = typeof features === "string" ? features : JSON.stringify(features)

    const result = await query(
      "INSERT INTO packages (name, price, discount_price, features, status, created_at) VALUES (?, ?, ?, ?, ?, NOW())",
      [name, price, discount_price || null, featuresString, validStatus],
    )

    return NextResponse.json({ success: true, id: result.insertId })
  } catch (error) {
    console.error("Error creating package:", error)
    return NextResponse.json({ error: "Failed to create package" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { id, name, price, discount_price, features, status } = await request.json()

    const validStatus = status === "inactive" ? "inactive" : "active"

    const featuresString = typeof features === "string" ? features : JSON.stringify(features)

    await query("UPDATE packages SET name = ?, price = ?, discount_price = ?, features = ?, status = ? WHERE id = ?", [
      name,
      price,
      discount_price || null,
      featuresString,
      validStatus,
      id,
    ])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating package:", error)
    return NextResponse.json({ error: "Failed to update package" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json()

    await query("DELETE FROM packages WHERE id = ?", [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting package:", error)
    return NextResponse.json({ error: "Failed to delete package" }, { status: 500 })
  }
}

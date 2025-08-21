import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const packages = await query(`
      SELECT 
        id,
        name,
        price,
        original_price,
        features,
        is_popular
      FROM packages 
      WHERE status = 'active'
      ORDER BY is_popular DESC, price ASC
      LIMIT 3
    `)

    const recommendedPackages = packages.map((pkg: any) => ({
      id: pkg.id,
      name: pkg.name,
      price: pkg.price,
      originalPrice: pkg.original_price,
      features: JSON.parse(pkg.features || "[]"),
      popular: pkg.is_popular === 1,
    }))

    return NextResponse.json(recommendedPackages)
  } catch (error) {
    console.error("Error fetching recommended packages:", error)
    return NextResponse.json([])
  }
}

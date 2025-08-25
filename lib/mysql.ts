import mysql from "mysql2/promise"

const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "", // Default Laragon MySQL password is empty
  database: process.env.DB_NAME || "sobat_dinas",
  port: Number.parseInt(process.env.DB_PORT || "3306"),
}

export async function query(sql: string, params: any[] = []) {
  try {
    const connection = await mysql.createConnection(dbConfig)
    try {
      const [rows] = await connection.execute(sql, params)
      return rows as any[]
    } finally {
      await connection.end()
    }
  } catch (error) {
    console.error("Database connection error:", error)
    throw error
  }
}

export async function connectDB() {
  try {
    const connection = await mysql.createConnection(dbConfig)
    return connection
  } catch (error) {
    console.error("Database connection failed:", error)
    throw error
  }
}

// User functions
export async function authenticateUser(email: string, password: string) {
  const sql = "SELECT id, name, email, role FROM users WHERE email = ? AND password = MD5(?)"
  const params = [email, password]
  return await query(sql, params)
}

export async function getUserById(id: string) {
  const sql = "SELECT id, name, email, role FROM users WHERE id = ?"
  const params = [id]
  return await query(sql, params)
}

// Tryout functions
export async function getTryoutHistory(userId: string) {
  const sql = `
    SELECT tr.*, t.name as tryout_name, t.category
    FROM tryout_results tr
    JOIN tryouts t ON tr.tryout_id = t.id
    WHERE tr.user_id = ?
    ORDER BY tr.completed_at DESC
  `
  const params = [userId]
  return await query(sql, params)
}

export async function getLeaderboard(tryoutId?: string) {
  let sql = `
    SELECT u.name, tr.tiu_score, tr.twk_score, tr.tkp_score, tr.total_score,
           ROW_NUMBER() OVER (ORDER BY tr.total_score DESC) as rank
    FROM tryout_results tr
    JOIN users u ON tr.user_id = u.id
  `
  const params: any[] = []

  if (tryoutId) {
    sql += " WHERE tr.tryout_id = ?"
    params.push(tryoutId)
  }

  sql += " ORDER BY tr.total_score DESC LIMIT 100"

  return await query(sql, params)
}

// Admin functions
export async function getAllUsers() {
  const sql = `
    SELECT u.*, up.package_name as active_package
    FROM users u
    LEFT JOIN user_packages up ON u.id = up.user_id AND up.status = 'active'
    WHERE u.role = 'user'
    ORDER BY u.created_at DESC
  `
  return await query(sql)
}

export async function getPackages() {
  const sql = "SELECT * FROM packages ORDER BY price ASC"
  return await query(sql)
}

export async function getQuestions(category?: string) {
  let sql = "SELECT * FROM questions"
  const params: any[] = []

  if (category) {
    sql += " WHERE category = ?"
    params.push(category)
  }

  sql += " ORDER BY created_at DESC"

  return await query(sql, params)
}

export async function getTransactions() {
  const sql = `
    SELECT t.*, u.name as user_name, u.email as user_email
    FROM transactions t
    JOIN users u ON t.user_id = u.id
    ORDER BY t.created_at DESC
  `
  return await query(sql)
}

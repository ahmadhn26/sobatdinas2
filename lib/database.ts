// Using MySQL instead of Supabase
// import { createClient } from "@supabase/supabase-js"

// Database configuration - Using MySQL instead of Supabase
// const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://example.supabase.co"
// const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "your-supabase-key"
// export const supabase = createClient(supabaseUrl, supabaseKey)

import { query } from "./mysql"

// Database types - Updated structure: Packages → Sessions → Questions
export interface User {
  id: string
  email: string
  name: string
  phone: string
  role: "user" | "admin"
  status: "active" | "blocked"
  created_at: string
  updated_at: string
}

export interface Package {
  id: string
  name: string
  price: number
  discount_price: number
  features: string[]
  session_count: number
  duration_months: number
  status: "active" | "inactive"
  created_at: string
}

export interface Session {
  id: string
  package_id: string
  name: string
  description: string
  duration_minutes: number
  question_count: number
  twk_count: number
  tiu_count: number
  tkp_count: number
  order_number: number
  status: "active" | "inactive"
  created_at: string
}

export interface Question {
  id: string
  session_id: string
  category: "TWK" | "TIU" | "TKP"
  subcategory: string
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  option_e: string
  correct_answer: "A" | "B" | "C" | "D" | "E"
  explanation: string
  difficulty: "easy" | "medium" | "hard"
  order_number: number
  created_at: string
}

export interface UserAnswer {
  id: string
  user_id: string
  session_id: string
  question_id: string
  selected_answer: "A" | "B" | "C" | "D" | "E" | null
  is_flagged: boolean
  answered_at: string
}

export interface SessionResult {
  id: string
  user_id: string
  session_id: string
  twk_score: number
  tiu_score: number
  tkp_score: number
  total_score: number
  twk_status: "LULUS" | "TIDAK LULUS"
  tiu_status: "LULUS" | "TIDAK LULUS"
  tkp_status: "LULUS" | "TIDAK LULUS"
  overall_status: "LULUS" | "TIDAK LULUS"
  rank_position: number
  completed_at: string
}

export interface UserPackage {
  id: string
  user_id: string
  package_id: string
  status: "active" | "expired"
  expires_at: string
  created_at: string
}

export interface Transaction {
  id: string
  user_id: string
  package_id: string
  amount: number
  payment_method: string
  payment_proof: string | null
  status: "pending" | "approved" | "rejected"
  created_at: string
  updated_at: string
}

// Database functions using MySQL
export const db = {
  // Users
  async getUsers() {
    try {
      const data = await query("SELECT * FROM users ORDER BY created_at DESC")
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getUserById(id: string) {
    try {
      const data = await query("SELECT * FROM users WHERE id = ?", [id])
      return { data: data[0] || null, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async createUser(user: Omit<User, "id" | "created_at" | "updated_at">) {
    try {
      const data = await query(
        "INSERT INTO users (name, email, phone, password, role, status) VALUES (?, ?, ?, ?, ?, ?)",
        [user.name, user.email, user.phone, user.password || "", user.role, user.status]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async updateUser(id: string, updates: Partial<User>) {
    try {
      const setClause = Object.keys(updates).map(key => `${key} = ?`).join(", ")
      const values = Object.values(updates)
      const data = await query(
        `UPDATE users SET ${setClause}, updated_at = NOW() WHERE id = ?`,
        [...values, id]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Packages
  async getPackages() {
    try {
      const data = await query(
        "SELECT * FROM packages WHERE status = 'active' ORDER BY price ASC"
      )
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getPackageById(id: string) {
    try {
      const data = await query("SELECT * FROM packages WHERE id = ? AND status = 'active'", [id])
      return { data: data[0] || null, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async createPackage(pkg: Omit<Package, "id" | "created_at">) {
    try {
      const data = await query(
        "INSERT INTO packages (name, price, discount_price, features, session_count, duration_months, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [pkg.name, pkg.price, pkg.discount_price, JSON.stringify(pkg.features), pkg.session_count, pkg.duration_months, pkg.status]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async updatePackage(id: string, updates: Partial<Package>) {
    try {
      const setClause = Object.keys(updates).map(key => `${key} = ?`).join(", ")
      const values = Object.values(updates).map(val => 
        typeof val === 'object' ? JSON.stringify(val) : val
      )
      const data = await query(
        `UPDATE packages SET ${setClause} WHERE id = ?`,
        [...values, id]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Sessions
  async getSessionsByPackageId(packageId: string) {
    try {
      const data = await query(
        "SELECT * FROM sessions WHERE package_id = ? AND status = 'active' ORDER BY order_number ASC",
        [packageId]
      )
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getSessionById(id: string) {
    try {
      const data = await query("SELECT * FROM sessions WHERE id = ?", [id])
      return { data: data[0] || null, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async createSession(session: Omit<Session, "id" | "created_at">) {
    try {
      const data = await query(
        "INSERT INTO sessions (package_id, name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [session.package_id, session.name, session.description, session.duration_minutes, session.question_count, session.twk_count, session.tiu_count, session.tkp_count, session.order_number, session.status]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async updateSession(id: string, updates: Partial<Session>) {
    try {
      const setClause = Object.keys(updates).map(key => `${key} = ?`).join(", ")
      const values = Object.values(updates)
      const data = await query(
        `UPDATE sessions SET ${setClause} WHERE id = ?`,
        [...values, id]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async deleteSession(id: string) {
    try {
      const data = await query("UPDATE sessions SET status = 'inactive' WHERE id = ?", [id])
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Questions (110 per session)
  async getAllQuestions() {
    try {
      const data = await query(
        "SELECT * FROM questions ORDER BY category, order_number ASC"
      )
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getQuestionsBySessionId(sessionId: string) {
    try {
      const data = await query(
        "SELECT * FROM questions WHERE session_id = ? ORDER BY order_number ASC",
        [sessionId]
      )
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getQuestionById(id: string) {
    try {
      const data = await query("SELECT * FROM questions WHERE id = ?", [id])
      return { data: data[0] || null, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async createQuestion(question: Omit<Question, "id" | "created_at">) {
    try {
      const data = await query(
        "INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [question.session_id || null, question.category, question.subcategory, question.question_text, question.option_a, question.option_b, question.option_c, question.option_d, question.option_e, question.correct_answer, question.explanation, question.difficulty, question.order_number]
      )
      return { data: data[0], error: null }
    } catch (error) {
      console.error("Error creating question:", error)
      return { data: null, error }
    }
  },

  async updateQuestion(id: string, updates: Partial<Question>) {
    try {
      const setClause = Object.keys(updates).map(key => `${key} = ?`).join(", ")
      const values = Object.values(updates)
      const data = await query(
        `UPDATE questions SET ${setClause} WHERE id = ?`,
        [...values, id]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async deleteQuestion(id: string) {
    try {
      const data = await query("DELETE FROM questions WHERE id = ?", [id])
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async createBulkQuestions(questions: Omit<Question, "id" | "created_at">[]) {
    try {
      const values = questions.map(q => [
        q.session_id, q.category, q.subcategory, q.question_text, 
        q.option_a, q.option_b, q.option_c, q.option_d, q.option_e, 
        q.correct_answer, q.explanation, q.difficulty, q.order_number
      ])
      
      let insertQuery = "INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES "
      insertQuery += values.map(() => "(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").join(", ")
      
      const data = await query(insertQuery, values.flat())
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // User Answers
  async saveUserAnswer(answer: Omit<UserAnswer, "id" | "answered_at">) {
    try {
      const data = await query(
        "INSERT INTO user_answers (user_id, session_id, question_id, selected_answer, is_flagged) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE selected_answer = VALUES(selected_answer), is_flagged = VALUES(is_flagged), answered_at = NOW()",
        [answer.user_id, answer.session_id, answer.question_id, answer.selected_answer, answer.is_flagged]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getUserAnswers(userId: string, sessionId: string) {
    try {
      const data = await query(
        "SELECT ua.*, q.* FROM user_answers ua JOIN questions q ON ua.question_id = q.id WHERE ua.user_id = ? AND ua.session_id = ?",
        [userId, sessionId]
      )
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Session Results
  async saveSessionResult(result: Omit<SessionResult, "id">) {
    try {
      const data = await query(
        "INSERT INTO session_results (user_id, session_id, twk_score, tiu_score, tkp_score, total_score, twk_status, tiu_status, tkp_status, overall_status, rank_position) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [result.user_id, result.session_id, result.twk_score, result.tiu_score, result.tkp_score, result.total_score, result.twk_status, result.tiu_status, result.tkp_status, result.overall_status, result.rank_position]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getSessionResult(userId: string, sessionId: string) {
    try {
      const data = await query(
        "SELECT sr.*, s.*, p.* FROM session_results sr JOIN sessions s ON sr.session_id = s.id JOIN packages p ON s.package_id = p.id WHERE sr.user_id = ? AND sr.session_id = ?",
        [userId, sessionId]
      )
      return { data: data[0] || null, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getUserSessionHistory(userId: string) {
    try {
      const data = await query(
        "SELECT sr.*, s.*, p.* FROM session_results sr JOIN sessions s ON sr.session_id = s.id JOIN packages p ON s.package_id = p.id WHERE sr.user_id = ? ORDER BY sr.completed_at DESC",
        [userId]
      )
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getSessionLeaderboard(sessionId: string) {
    try {
      const data = await query(
        "SELECT sr.*, u.name FROM session_results sr JOIN users u ON sr.user_id = u.id WHERE sr.session_id = ? ORDER BY sr.total_score DESC LIMIT 100",
        [sessionId]
      )
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // User Packages
  async getUserPackages(userId: string) {
    try {
      const data = await query(
        "SELECT up.*, p.* FROM user_packages up JOIN packages p ON up.package_id = p.id WHERE up.user_id = ? AND up.status = 'active' ORDER BY up.created_at DESC",
        [userId]
      )
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async createUserPackage(userPackage: Omit<UserPackage, "id" | "created_at">) {
    try {
      const data = await query(
        "INSERT INTO user_packages (user_id, package_id, status, expires_at) VALUES (?, ?, ?, ?)",
        [userPackage.user_id, userPackage.package_id, userPackage.status, userPackage.expires_at]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async updateUserPackage(id: string, updates: Partial<UserPackage>) {
    try {
      const setClause = Object.keys(updates).map(key => `${key} = ?`).join(", ")
      const values = Object.values(updates)
      const data = await query(
        `UPDATE user_packages SET ${setClause} WHERE id = ?`,
        [...values, id]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Transactions
  async createTransaction(transaction: Omit<Transaction, "id" | "created_at">) {
    try {
      const data = await query(
        "INSERT INTO transactions (id, user_id, package_id, amount, payment_method, payment_proof, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [Date.now().toString(), transaction.user_id, transaction.package_id, transaction.amount, transaction.payment_method, transaction.payment_proof, transaction.status]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getTransactions(status?: string) {
    try {
      let sql = "SELECT t.*, u.name as user_name, u.email as user_email, p.name as package_name FROM transactions t JOIN users u ON t.user_id = u.id JOIN packages p ON t.package_id = p.id"
      const params: any[] = []
      
      if (status) {
        sql += " WHERE t.status = ?"
        params.push(status)
      }
      
      sql += " ORDER BY t.created_at DESC"
      
      const data = await query(sql, params)
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  async updateTransactionStatus(id: string, status: string) {
    try {
      const data = await query(
        "UPDATE transactions SET status = ?, updated_at = NOW() WHERE id = ?",
        [status, id]
      )
      return { data: data[0], error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Admin Helper Functions
  async getPackageStats(packageId: string) {
    try {
      // Get package info
      const packageData = await query("SELECT * FROM packages WHERE id = ?", [packageId])
      if (!packageData.length) return { data: null, error: "Package not found" }

      // Get sessions count
      const sessionsData = await query("SELECT COUNT(*) as count FROM sessions WHERE package_id = ?", [packageId])
      
      // Get total questions count
      const questionsData = await query(
        "SELECT COUNT(*) as count FROM questions q JOIN sessions s ON q.session_id = s.id WHERE s.package_id = ?",
        [packageId]
      )

      return {
        data: {
          ...packageData[0],
          sessions_count: sessionsData[0].count,
          total_questions: questionsData[0].count,
        },
        error: null,
      }
    } catch (error) {
      return { data: null, error }
    }
  },

  async getSessionStats(sessionId: string) {
    try {
      // Get session with package info
      const sessionData = await query(
        "SELECT s.*, p.* FROM sessions s JOIN packages p ON s.package_id = p.id WHERE s.id = ?",
        [sessionId]
      )
      if (!sessionData.length) return { data: null, error: "Session not found" }

      // Get questions breakdown by category
      const questionsBreakdown = await query(
        "SELECT category, COUNT(*) as count FROM questions WHERE session_id = ? GROUP BY category",
        [sessionId]
      )

      const breakdown = {
        TWK: questionsBreakdown.find((q: any) => q.category === "TWK")?.count || 0,
        TIU: questionsBreakdown.find((q: any) => q.category === "TIU")?.count || 0,
        TKP: questionsBreakdown.find((q: any) => q.category === "TKP")?.count || 0,
      }

      return {
        data: {
          ...sessionData[0],
          question_breakdown: breakdown,
        },
        error: null,
      }
    } catch (error) {
      return { data: null, error }
    }
  },
}

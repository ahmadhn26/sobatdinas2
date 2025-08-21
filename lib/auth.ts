export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "user"
}

// Hardcoded users for testing
const USERS = [
  {
    id: "1",
    name: "Admin Sobat Dinas",
    email: "admin@sobatdinas.id",
    password: "admin123",
    role: "admin" as const,
  },
  {
    id: "2",
    name: "Budi Santoso",
    email: "budi@gmail.com",
    password: "user123",
    role: "user" as const,
  },
  {
    id: "3",
    name: "Siti Nurhaliza",
    email: "siti@gmail.com",
    password: "user123",
    role: "user" as const,
  },
]

export function authenticateUser(email: string, password: string): User | null {
  const user = USERS.find((u) => u.email === email && u.password === password)
  if (user) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    }
  }
  return null
}

export function getUserById(id: string): User | null {
  const user = USERS.find((u) => u.id === id)
  if (user) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    }
  }
  return null
}

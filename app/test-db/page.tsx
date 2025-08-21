"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function TestDatabase() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const testConnection = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/test-db")
      const data = await response.json()
      setResult(data)
    } catch (error) {
      setResult({
        success: false,
        message: "Failed to test connection",
        error: error.message,
      })
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto pt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Database Connection Test</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={testConnection} disabled={loading} className="w-full">
              {loading ? "Testing Connection..." : "Test Database Connection"}
            </Button>

            {result && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant={result.success ? "default" : "destructive"}>
                    {result.success ? "SUCCESS" : "FAILED"}
                  </Badge>
                  <span>{result.message}</span>
                </div>

                {result.success && (
                  <div className="bg-green-50 p-4 rounded-lg space-y-2">
                    <p>
                      <strong>Database:</strong> {result.database}
                    </p>
                    <p>
                      <strong>Connection:</strong> {result.connection}
                    </p>
                    <p>
                      <strong>Tables Exist:</strong> {result.tablesExist ? "Yes" : "No"}
                    </p>
                    {!result.tablesExist && (
                      <p className="text-amber-600">⚠️ Tables not found. Please import sobat_dinas_complete.sql</p>
                    )}
                  </div>
                )}

                {!result.success && (
                  <div className="bg-red-50 p-4 rounded-lg space-y-2">
                    <p>
                      <strong>Error:</strong> {result.error}
                    </p>
                    {result.details && (
                      <div>
                        <p>
                          <strong>Connection Details:</strong>
                        </p>
                        <ul className="list-disc list-inside ml-4">
                          <li>Host: {result.details.host}</li>
                          <li>Port: {result.details.port}</li>
                          <li>User: {result.details.user}</li>
                          <li>Database: {result.details.database}</li>
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

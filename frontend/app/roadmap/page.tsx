"use client"

import { useState } from "react"
import api from "../../services/api"
import PageNav from "../../components/PageNav"

export default function RoadmapPage() {
  const [goal, setGoal] = useState("")
  const [level, setLevel] = useState("")
  const [roadmap, setRoadmap] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const generateRoadmap = async () => {
    try {
      setLoading(true)

      const response = await api.post("/generate-roadmap", {
        goal,
        level
      })

      console.log("API RESPONSE 👉", response.data)

      setRoadmap(response.data)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  // ✅ UNIVERSAL SAFE CONVERTER
  const getPlanArray = () => {
    if (!roadmap) return []

    const data = roadmap.plan || roadmap.roadmap || roadmap

    if (Array.isArray(data)) return data

    if (typeof data === "string") {
      return data.split(/[\n,]/).map((item) => item.trim())
    }

    if (typeof data === "object") {
      return Object.values(data)
    }

    return []
  }

  const planArray = getPlanArray()

  return (
    <div
      className={`min-h-screen bg-gradient-to-r from-teal-500 to-blue-600 ${
        planArray.length > 0 ? "p-4" : "flex items-center justify-center"
      }`}
    >
      <div
        style={{
          width: "100%",
          maxWidth: planArray.length > 0 ? "98%" : "700px",
          margin: "0 auto",
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(37, 99, 235, 0.08)",
          border: "1px solid #dbeafe",
          transition: "all 0.4s ease"
        }}
      >
        {/* Header */}
        <h1 style={{ fontSize: "32px", marginBottom: "10px", color: "#0f172a" }}>
          AI Career Roadmap
        </h1>

        <p style={{ color: "#475569", marginBottom: "24px" }}>
          Enter your goal and current level to generate a roadmap.
        </p>

        {/* Inputs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <input
            placeholder="Enter your goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc"
            }}
          />

          <input
            placeholder="Your level (Beginner / Intermediate)"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc"
            }}
          />

          <button
            onClick={generateRoadmap}
            disabled={loading}
            style={{
              padding: "10px",
              borderRadius: "10px",
              background: "#2563eb",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? "Generating..." : "Generate Roadmap"}
          </button>
        </div>

        {/* Output */}
        {planArray.length > 0 && (
          <div
            style={{
              marginTop: "28px",
              padding: "20px",
              borderRadius: "16px",
              background: "#f8fafc",
              border: "1px solid #dbeafe",
              maxHeight: "70vh",
              overflowY: "auto"
            }}
          >
            <h2 style={{ color: "#2563eb", marginBottom: "12px" }}>
              Generated Plan
            </h2>

            {planArray.map((item: string, index: number) => (
              <p
                key={index}
                style={{
                  marginBottom: "10px",
                  color: "#0f172a",
                  whiteSpace: "pre-line"
                }}
              >
                {item}
              </p>
            ))}
          </div>
        )}

        <PageNav />
      </div>
    </div>
  )
}
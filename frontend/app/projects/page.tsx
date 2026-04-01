"use client"

import { useState } from "react"
import api from "../../services/api"
import PageNav from "../../components/PageNav"

export default function Projects() {
  const [domain, setDomain] = useState("")
  const [project, setProject] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!domain) {
      alert("Please enter a domain")
      return
    }

    try {
      setLoading(true)

      const res = await api.post("/generate-project", { domain })

      console.log("API RESPONSE 👉", res.data)

      setProject(res.data)
    } catch (error) {
      console.error("API error:", error)
      alert("There was a problem generating the project.")
    } finally {
      setLoading(false)
    }
  }

  // ✅ SAFE TECH STACK HANDLER
  const getTechStack = () => {
    if (!project) return []

    const data = project.tech_stack

    // Case 1: already array
    if (Array.isArray(data)) return data

    // Case 2: string → split
    if (typeof data === "string") {
      return data.split(/[,]/).map((t: string) => t.trim())
    }

    // Case 3: object → values
    if (typeof data === "object") {
      return Object.values(data)
    }

    return []
  }

  const techStack = getTechStack()

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-teal-500 to-blue-600">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl">

        <h1 className="text-3xl text-blue-600 font-bold mb-6 text-center">
          AI Project Generator
        </h1>

        {/* Input Section */}
        <div className="flex gap-3 mb-6">
          <input
            className="flex-1 border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Domain (Healthcare / Finance)"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          />

          <button
            className="bg-teal-500 hover:bg-teal-600 transition text-white px-4 py-2 rounded-lg disabled:opacity-60"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        {/* Output */}
        {project && (
          <div className="mt-6 p-4 bg-gray-100 rounded">

            <h2 className="font-bold text-lg mb-2">
              {project.project || "Project Title"}
            </h2>

            <p className="mb-2">
              <strong>Dataset:</strong> {project.dataset || "Not specified"}
            </p>

            <p className="font-semibold">Tech Stack:</p>

            {techStack.length > 0 ? (
              <ul className="list-disc ml-5">
                {techStack.map((t: any, i: number) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No tech stack available</p>
            )}
          </div>
        )}

        <PageNav />
      </div>
    </div>
  )
}
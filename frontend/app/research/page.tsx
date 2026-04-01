"use client"

import { useState } from "react"
import api from "../../services/api"
import PageNav from "../../components/PageNav"

export default function Research() {

  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")

  const handleAsk = async () => {
    console.log("Question:", question)

    if (!question) {
      alert("Please enter a question")
      return
    }

    try {
      const res = await api.post("/research", { question })
      setAnswer(res.data.answer)
    } catch (error) {
      console.error("API error:", error)
      alert("There was a problem getting an answer. Please try again.")
    }
  }

  return (
     <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-teal-500 to-blue-600">
      <div className="min-h-screen flex items-center justify-center ">
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl">

    <h1 className="text-3xl text-blue-600 font-bold mb-6 text-center">
      Research Assistant
    </h1>

    {/* Input Section */}
    <div className="flex gap-3 mb-6">
      <input
        className="flex-1 border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Ask a research question"
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button
        className="bg-teal-500 hover:bg-teal-600 transition text-white px-4 py-2 rounded-lg"
        onClick={handleAsk}
      >
        Ask
      </button>
    </div>

    {answer && (
      <div className="bg-slate-50 border border-gray-200 rounded-lg p-4 mt-4">
        <h2 className="text-xl font-semibold mb-2">Answer</h2>
        <p>{answer}</p>
      </div>
    )}

    <PageNav />
    </div>
  
  </div>

   

    </div>
  )
}
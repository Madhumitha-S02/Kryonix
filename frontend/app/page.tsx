"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Home() {

  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/dashboard")
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-teal-500 to-blue-600">

      <div className="text-center text-white">

        <h1 className="text-5xl font-bold mb-6">
          Kryonix
        </h1>

        <p className="text-xl mb-8">
          Your AI-powered learning companion
        </p>

        <div className="animate-pulse">
          Redirecting to dashboard...
        </div>

      </div>

    </div>
  )
}
"use client"

import Sidebar from "../../components/Sidebar"
import Link from "next/link"

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* 🔥 FULL IMAGE BACKGROUND AREA */}
      <div
        className="flex-1 relative text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1531482615713-2afd69097998')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        {/* 🔥 DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* 🔥 CONTENT OVER IMAGE */}
        <div className="relative z-10 p-10">

          {/* Title */}
          <h1 className="text-3xl font-bold mb-8">
            Kryonix-<i>Where AI Shapes Your Journey</i>
          </h1>
          <p className="w-full mb-8 text-gray-200 leading-relaxed bg-black/40 p-6 rounded-xl backdrop-blur-sm">
          Kryonix is your intelligent learning companion designed to simplify your academic and career journey.
          It helps you generate personalized career roadmaps, create structured study plans, and explore innovative project ideas based on your interests.
          With built-in AI-powered research assistance, you can quickly find answers and deepen your understanding of any topic.
          The platform combines machine learning, natural language processing, and smart recommendations to guide your learning effectively.
          Whether you're a beginner or an advanced learner, this system adapts to your level and goals.
          It enables you to track your progress, stay organized, and focus on what truly matters.
          By integrating planning, learning, and building in one place, Kryonix acts like your personal academic operating system.
          Start exploring, keep learning, and build real-world skills with confidence.
        </p>

          {/* 🔥 STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

            <div className="bg-white/90 text-black p-5 rounded-xl shadow">
              <p className="text-gray-500 text-sm">Roadmaps Generated</p>
              <h2 className="text-2xl font-bold text-blue-600">12</h2>
            </div>

            <div className="bg-white/90 text-black p-5 rounded-xl shadow">
              <p className="text-gray-500 text-sm">Study Plans Created</p>
              <h2 className="text-2xl font-bold text-teal-600">8</h2>
            </div>

            <div className="bg-white/90 text-black p-5 rounded-xl shadow">
              <p className="text-gray-500 text-sm">Projects Generated</p>
              <h2 className="text-2xl font-bold text-purple-600">5</h2>
            </div>

          </div>

          {/* 🔥 YOUR CARDS (ON IMAGE) */}
          <div className="grid grid-cols-2 gap-6">

            <Link href="/roadmap">
              <div className="p-6 bg-white/90 text-black rounded-xl shadow cursor-pointer
              hover:shadow-xl hover:scale-105 transition duration-300">

                <h2 className="text-xl font-semibold mb-2">
                  Career Roadmap
                </h2>

                <p>
                  Generate AI learning roadmap.
                </p>

              </div>
            </Link>

            <Link href="/study-planner">
              <div className="p-6 bg-white/90 text-black rounded-xl shadow cursor-pointer
              hover:shadow-xl hover:scale-105 transition duration-300">

                <h2 className="text-xl font-semibold mb-2">
                  Study Planner
                </h2>

                <p>
                  Create a daily study schedule.
                </p>

              </div>
            </Link>

            <Link href="/research">
              <div className="p-6 bg-white/90 text-black rounded-xl shadow cursor-pointer
              hover:shadow-xl hover:scale-105 transition duration-300">

                <h2 className="text-xl font-semibold mb-2">
                  Research Assistant
                </h2>

                <p>
                  Ask questions about research topics.
                </p>

              </div>
            </Link>

            <Link href="/projects">
              <div className="p-6 bg-white/90 text-black rounded-xl shadow cursor-pointer
              hover:shadow-xl hover:scale-105 transition duration-300">

                <h2 className="text-xl font-semibold mb-2">
                  Project Generator
                </h2>

                <p>
                  Get AI project ideas.
                </p>

              </div>
            </Link>

          </div>

        </div>
      </div>
    </div>
  )
}
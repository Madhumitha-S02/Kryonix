"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Sidebar() {

  const pathname = usePathname()

  const menu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Career Roadmap", path: "/roadmap" },
    { name: "Study Planner", path: "/study-planner" },
    { name: "Research Assistant", path: "/research" },
    { name: "Project Generator", path: "/projects" }
  ]

  return (
    <div className="w-64 min-h-screen bg-white p-6 shadow-md">

      <h1 className="text-2xl font-bold text-teal-600 mb-10">
        Kryonix
      </h1>

      <div className="flex flex-col gap-2">

        {menu.map((item) => (

          <Link key={item.path} href={item.path}>

            <div
              className={`p-3 rounded-lg cursor-pointer transition-all duration-200
              
              ${pathname === item.path
                ? "bg-gradient-to-r from-teal-500 to-blue-500 text-white"
                : "hover:bg-gradient-to-r hover:from-teal-100 hover:to-blue-100"
              }`}
            >
              {item.name}
            </div>

          </Link>

        ))}

      </div>

    </div>
  )
}
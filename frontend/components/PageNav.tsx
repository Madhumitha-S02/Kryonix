"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function PageNav() {

  const pathname = usePathname()

  const pages = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Career Roadmap", path: "/roadmap" },
    { name: "Study Planner", path: "/study-planner" },
    { name: "Research Assistant", path: "/research" },
    { name: "Project Generator", path: "/projects" }
  ]

  return (
    <div className="flex flex-wrap gap-4 mt-10 justify-center">

      {pages
        .filter((page) => page.path !== pathname)
        .map((page) => (

          <Link key={page.path} href={page.path}>

            <button
              className="
              px-5 py-2 rounded-lg font-medium
              border border-gray-300
              bg-white text-gray-700
              transition-all duration-300

              hover:bg-gradient-to-r hover:from-teal-500 hover:to-blue-500
              hover:text-white hover:border-transparent
              hover:shadow-md hover:scale-105
              "
            >
              {page.name}
            </button>

          </Link>

      ))}

    </div>
  )
}
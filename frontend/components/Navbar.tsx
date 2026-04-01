export default function Navbar() {
  return (
    <div className="w-full h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm">

      <h1 className="text-xl font-bold text-blue-600">
        
      </h1>

      <div className="flex items-center gap-4">

        <input
          placeholder="Search..."
          className="border rounded-lg px-3 py-1 outline-none focus:border-teal-500"
        />

        <div className="w-9 h-9 rounded-full bg-gradient-to-r from-teal-500 to-blue-600 flex items-center justify-center text-white font-bold">
          U
        </div>

      </div>
    </div>
  )
}
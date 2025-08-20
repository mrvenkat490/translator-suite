import { BrowserRouter as Router, Routes, Route, NavLink, Link } from "react-router-dom"
import Translator from "./pages/Translator"
import Randomizer from "./pages/Randomizer"
import { useState } from "react"
import { Languages, KeyRound, Home as HomeIcon } from "lucide-react"

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Navbar */}
        <nav className="bg-black text-white p-4 flex justify-between items-center shadow-md">
          <h1 className="text-xl font-bold">🚀 My Tools</h1>

          {/* Desktop menu */}
          <div className="hidden md:flex gap-6">
            <NavLink to="/" end className={({ isActive }) => isActive ? "font-bold text-yellow-400 underline" : "hover:underline"}>
              Home
            </NavLink>
            <NavLink to="/translator" className={({ isActive }) => isActive ? "font-bold text-yellow-400 underline" : "hover:underline"}>
              Translator
            </NavLink>
            <NavLink to="/random" className={({ isActive }) => isActive ? "font-bold text-yellow-400 underline" : "hover:underline"}>
              Random String
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </nav>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-gray-900 text-white flex flex-col gap-4 p-4">
            <NavLink to="/" end onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/translator" onClick={() => setMenuOpen(false)}>
              Translator
            </NavLink>
            <NavLink to="/random" onClick={() => setMenuOpen(false)}>
              Random String
            </NavLink>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-grow p-8">
          <Routes>
            {/* Home with feature cards */}
            <Route
              path="/"
              element={
                <div className="text-center space-y-8">
                  <h1 className="text-4xl font-bold">Welcome 🚀</h1>
                  <p className="text-gray-600 text-lg">Choose a tool below to get started:</p>

                  {/* Feature cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <Link
                      to="/translator"
                      className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition transform duration-200 flex flex-col items-center gap-4"
                    >
                      <Languages className="w-12 h-12 text-blue-500" />
                      <h2 className="text-2xl font-semibold">🌍 Translator</h2>
                      <p className="text-gray-600">Translate English text into Hindi, Telugu, Tamil, and more.</p>
                    </Link>

                    <Link
                      to="/random"
                      className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition transform duration-200 flex flex-col items-center gap-4"
                    >
                      <KeyRound className="w-12 h-12 text-green-500" />
                      <h2 className="text-2xl font-semibold">🔑 Random String Generator</h2>
                      <p className="text-gray-600">Quickly generate secure random strings with custom options.</p>
                    </Link>
                  </div>
                </div>
              }
            />

            <Route path="/translator" element={<Translator />} />
            <Route path="/random" element={<Randomizer />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-black text-white text-center py-4">
          <p className="text-sm">
            Made with ❤️ by <span className="font-semibold">Gandhi</span> © {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </Router>
  )
}

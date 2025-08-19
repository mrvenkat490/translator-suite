import { HashRouter as Router, Routes, Route, NavLink } from "react-router-dom"
import { useState } from "react"
import Translator from "./pages/Translator"
import Randomizer from "./pages/Randomizer"

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar */}
        <nav className="bg-black text-white p-4 shadow-md">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            {/* Logo / Title */}
            <h1 className="text-lg font-bold">🚀 My Tools</h1>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-6">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isActive
                      ? "bg-yellow-400 text-black font-bold"
                      : "hover:bg-gray-700"
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/translator"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isActive
                      ? "bg-yellow-400 text-black font-bold"
                      : "hover:bg-gray-700"
                  }`
                }
              >
                Translator
              </NavLink>

              <NavLink
                to="/random"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isActive
                      ? "bg-yellow-400 text-black font-bold"
                      : "hover:bg-gray-700"
                  }`
                }
              >
                Random String
              </NavLink>
            </div>

            {/* Hamburger Button (Mobile) */}
            <button
              className="md:hidden p-2 rounded hover:bg-gray-700"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>

          {/* Mobile Dropdown Menu */}
          {menuOpen && (
            <div className="flex flex-col mt-3 space-y-2 md:hidden">
              <NavLink
                to="/"
                end
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isActive
                      ? "bg-yellow-400 text-black font-bold"
                      : "hover:bg-gray-700"
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/translator"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isActive
                      ? "bg-yellow-400 text-black font-bold"
                      : "hover:bg-gray-700"
                  }`
                }
              >
                Translator
              </NavLink>

              <NavLink
                to="/random"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isActive
                      ? "bg-yellow-400 text-black font-bold"
                      : "hover:bg-gray-700"
                  }`
                }
              >
                Random String
              </NavLink>
            </div>
          )}
        </nav>

        {/* Page Content */}
        <main className="p-6 flex justify-center">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-lg p-8">
            <Routes>
              <Route
                path="/"
                element={
                  <div className="text-center space-y-6">
                    <h1 className="text-4xl font-extrabold text-gray-800">
                      Welcome 🚀
                    </h1>
                    <p className="text-lg text-gray-600">
                      Choose a tool from the navbar above.
                    </p>
                  </div>
                }
              />
              <Route path="/translator" element={<Translator />} />
              <Route path="/random" element={<Randomizer />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  )
}

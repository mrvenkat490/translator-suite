import { useState } from "react"
import { Link } from "react-router-dom"

export default function Randomizer() {
  const [length, setLength] = useState(12)
  const [lower, setLower] = useState(true)
  const [upper, setUpper] = useState(true)
  const [numbers, setNumbers] = useState(true)
  const [symbols, setSymbols] = useState(false)
  const [result, setResult] = useState("")

  const generate = () => {
    const lowerChars = "abcdefghijklmnopqrstuvwxyz"
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const numChars = "0123456789"
    const symChars = "!@#$%^&*()_+-=[]{}|;:,.<>?"

    let chars = ""
    if (lower) chars += lowerChars
    if (upper) chars += upperChars
    if (numbers) chars += numChars
    if (symbols) chars += symChars

    if (!chars) {
      setResult("⚠️ Please select at least one option")
      return
    }

    let output = ""
    for (let i = 0; i < length; i++) {
      output += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setResult(output)
  }

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8 space-y-6">
      <h2 className="text-2xl font-bold text-center">🔑 Random String Generator</h2>

      <div className="flex items-center gap-4">
        <label className="font-medium">Length:</label>
        <input
          type="number"
          min="4"
          max="64"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-20 border rounded p-2"
        />
      </div>

      <div className="flex flex-wrap gap-4">
        <label>
          <input type="checkbox" checked={lower} onChange={() => setLower(!lower)} /> Lowercase
        </label>
        <label>
          <input type="checkbox" checked={upper} onChange={() => setUpper(!upper)} /> Uppercase
        </label>
        <label>
          <input type="checkbox" checked={numbers} onChange={() => setNumbers(!numbers)} /> Numbers
        </label>
        <label>
          <input type="checkbox" checked={symbols} onChange={() => setSymbols(!symbols)} /> Symbols
        </label>
      </div>

      <div className="flex gap-4">
        <button
          onClick={generate}
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Regenerate
        </button>
        <button
          onClick={() => navigator.clipboard.writeText(result)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Copy
        </button>
      </div>

      {result && (
        <div className="p-4 bg-gray-50 rounded shadow text-center">
          <p className="font-mono text-lg break-all">{result}</p>
        </div>
      )}

      {/* ✅ Back to Home */}
      <div className="text-center pt-4">
        <Link
          to="/"
          className="inline-block bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded transition"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  )
}

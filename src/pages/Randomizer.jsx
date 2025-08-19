import { useState } from "react"

export default function Randomizer() {
  const [length, setLength] = useState(12)
  const [lower, setLower] = useState(true)
  const [upper, setUpper] = useState(true)
  const [numbers, setNumbers] = useState(true)
  const [symbols, setSymbols] = useState(false)
  const [result, setResult] = useState("")
  const [strength, setStrength] = useState("")

  const calculateStrength = (str) => {
    let score = 0
    if (str.length >= 8) score++
    if (/[a-z]/.test(str)) score++
    if (/[A-Z]/.test(str)) score++
    if (/[0-9]/.test(str)) score++
    if (/[^a-zA-Z0-9]/.test(str)) score++

    if (score <= 2) return "Weak ❌"
    if (score === 3) return "Medium ⚠️"
    return "Strong ✅"
  }

  const generate = () => {
    let chars = ""
    if (lower) chars += "abcdefghijklmnopqrstuvwxyz"
    if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if (numbers) chars += "0123456789"
    if (symbols) chars += "!@#$%^&*()_+{}[]<>?"

    if (!chars) return setResult("⚠️ Please select at least one option")

    let str = ""
    for (let i = 0; i < length; i++) {
      str += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setResult(str)
    setStrength(calculateStrength(str))
  }

  const copyToClipboard = () => {
    if (!result) return
    navigator.clipboard.writeText(result)
    alert("Copied to clipboard ✅")
  }

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-gray-800">
        🔑 Random String Generator
      </h2>

      {/* Length Input */}
      <div className="flex items-center gap-4">
        <label className="font-semibold">Length:</label>
        <input
          type="number"
          min="4"
          max="50"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="border rounded-lg p-2 w-20"
        />
      </div>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={lower}
            onChange={() => setLower(!lower)}
          />
          Lowercase
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={upper}
            onChange={() => setUpper(!upper)}
          />
          Uppercase
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={numbers}
            onChange={() => setNumbers(!numbers)}
          />
          Numbers
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={symbols}
            onChange={() => setSymbols(!symbols)}
          />
          Symbols
        </label>
      </div>

      {/* Result */}
      <div className="flex items-center gap-3">
        <input
          type="text"
          readOnly
          value={result}
          placeholder="Click generate..."
          className="flex-1 border rounded-lg p-2 bg-gray-50"
        />
        <button
          onClick={copyToClipboard}
          className="bg-yellow-400 px-3 py-2 rounded-lg shadow hover:bg-yellow-500 transition"
        >
          Copy
        </button>
      </div>

      {/* Strength Indicator */}
      {result && (
        <p
          className={`font-semibold ${
            strength.includes("Weak")
              ? "text-red-600"
              : strength.includes("Medium")
              ? "text-yellow-600"
              : "text-green-600"
          }`}
        >
          Strength: {strength}
        </p>
      )}

      {/* Buttons */}
      <button
        onClick={generate}
        className="w-full bg-black text-white py-2 rounded-lg shadow hover:bg-gray-800 transition"
      >
        Regenerate
      </button>
    </section>
  )
}

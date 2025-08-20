import { useState } from "react"
import { Link } from "react-router-dom"

export default function Translator() {
  const [text, setText] = useState("")
  const [translated, setTranslated] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [to, setTo] = useState("hi") // default target: Hindi

  const translate = async () => {
    if (!text.trim()) return
    setLoading(true)
    setError("")
    setTranslated("")

    try {
      const res = await fetch(import.meta.env.VITE_RAPIDAPI_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
          "X-RapidAPI-Host": import.meta.env.VITE_RAPIDAPI_HOST,
        },
        body: JSON.stringify({
          text,
          to,
          from_lang: "en",
        }),
      })

      if (!res.ok) throw new Error(`HTTP error ${res.status}`)
      const data = await res.json()
      const output =
        data?.[0]?.translated ||
        data?.translated_text ||
        JSON.stringify(data)

      setTranslated(output)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8 space-y-6">
      <h2 className="text-2xl font-bold text-center">🌍 Text Translator</h2>

      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 border rounded p-2"
          placeholder="Enter English text..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <select
          className="border rounded p-2"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        >
          <option value="hi">Hindi</option>
          <option value="te">Telugu</option>
          <option value="ta">Tamil</option>
          <option value="mr">Marathi</option>
          <option value="bn">Bengali</option>
          <option value="fr">French</option>
        </select>
        <button
          onClick={translate}
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          {loading ? "Translating..." : "Translate"}
        </button>
      </div>

      {error && <p className="text-red-600">{error}</p>}
      {translated && (
        <div className="p-4 bg-gray-50 rounded shadow text-center">
          <p className="font-semibold">Result:</p>
          <p className="text-lg">{translated}</p>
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

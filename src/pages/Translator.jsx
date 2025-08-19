import { useState } from "react"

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
          text: text,
          to: to,
          from_lang: "en",
        }),
      })

      if (!res.ok) throw new Error(`HTTP error ${res.status}`)
      const data = await res.json()

      const output =
        data?.[0]?.translated || data?.translated_text || JSON.stringify(data)

      setTranslated(output)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-gray-800">
        🌍 Text Translator
      </h2>

      {/* Input */}
      <textarea
        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-yellow-400"
        placeholder="Enter English text..."
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Options */}
      <div className="flex items-center gap-4">
        <select
          className="border rounded-lg p-2 flex-1"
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
          className="bg-black text-white px-5 py-2 rounded-lg shadow hover:bg-gray-800 transition"
        >
          {loading ? "Translating..." : "Translate"}
        </button>
      </div>

      {/* Result */}
      {error && <p className="text-red-600 font-semibold">{error}</p>}
      {translated && (
        <div className="p-4 bg-gray-50 rounded-lg shadow-inner">
          <p className="font-semibold text-gray-700">Result:</p>
          <p className="mt-2 text-lg">{translated}</p>
        </div>
      )}
    </section>
  )
}

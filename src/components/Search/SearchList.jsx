import { useState } from "react"

export default function SearchList() {
  const names = ["Eshwar", "Karthik", "Arjun", "Sneha", "Rahul", "Aarav"]
  const [query, setQuery] = useState("")

  const highlight = (text) => {
    const parts = text.split(new RegExp(`(${query})`, 'gi'))
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase()
        ? <b key={i}>{part}</b>
        : part
    )
  }

  const filtered = names.filter(n =>
    n.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Live Search</h2>

      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="border p-2 mb-3 w-full"
        placeholder="Search name..."
      />

      <p>Matches: {filtered.length}</p>

      {filtered.length === 0 && <p>No matches found</p>}

      {filtered.map((name, i) => (
        <p key={i}>{highlight(name)}</p>
      ))}
    </div>
  )
}

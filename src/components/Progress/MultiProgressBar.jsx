import { useState } from "react"

export default function MultiProgressBar() {
  const [values, setValues] = useState([30, 50, 70])

  const handleChange = (i, val) => {
    let num = Math.max(0, Math.min(100, Number(val)))
    const copy = [...values]
    copy[i] = num
    setValues(copy)
  }

  const avg = Math.floor(values.reduce((a, b) => a + b, 0) / values.length)

  const getColor = v => {
    if (v < 40) return "bg-red-500"
    if (v > 70) return "bg-green-500"
    return "bg-yellow-500"
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Progress Bars</h2>

      {/* Main Bar */}
      <div className="w-full bg-gray-200 h-6 rounded mb-4">
        <div
          className={`${getColor(avg)} h-6 rounded transition-all`}
          style={{ width: `${avg}%` }}
        />
      </div>
      <p>Main Average: {avg}%</p>

      {/* Sub Inputs */}
      {values.map((v, i) => (
        <div key={i} className="mt-4">
          <input
            type="number"
            value={v}
            onChange={e => handleChange(i, e.target.value)}
            className="border p-2 mb-1 w-full"
          />
          <div className="w-full bg-gray-200 h-4 rounded">
            <div
              className={`${getColor(v)} h-4 rounded transition-all`}
              style={{ width: `${v}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

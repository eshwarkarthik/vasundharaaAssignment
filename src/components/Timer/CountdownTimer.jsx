import { useState, useEffect, useRef } from "react"

export default function CountdownTimer() {
  const [seconds, setSeconds] = useState(10)
  const [timeLeft, setTimeLeft] = useState(10)
  const [status, setStatus] = useState("idle")
  const intervalRef = useRef(null)

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("timer"))
    if (saved && saved.status === "running") {
      const remaining = Math.max(0, saved.endTime - Date.now())
      setTimeLeft(remaining / 1000)
      setStatus("running")
    }
  }, [])

  useEffect(() => {
    if (status === "running") {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 0.01) {
            clearInterval(intervalRef.current)
            setStatus("completed")
            return 0
          }
          return prev - 0.01
        })
      }, 10)
    }
    return () => clearInterval(intervalRef.current)
  }, [status])

  useEffect(() => {
    if (status === "running") {
      localStorage.setItem("timer", JSON.stringify({
        endTime: Date.now() + timeLeft * 1000,
        status
      }))
    }
  }, [timeLeft, status])

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Countdown Timer</h2>

      <input
        type="number"
        disabled={status === "running"}
        value={seconds}
        onChange={e => {
          setSeconds(e.target.value)
          setTimeLeft(e.target.value)
        }}
        className="border p-2 mb-3"
      />

      <p className="text-2xl">{timeLeft.toFixed(2)}s</p>
      <p>Status: {status}</p>

      <div className="space-x-2 mt-3">
        <button onClick={() => setStatus("running")} className="bg-blue-500 text-white px-3 py-1">Start</button>
        <button onClick={() => setStatus("paused")} className="bg-yellow-500 text-white px-3 py-1">Pause</button>
        <button onClick={() => setStatus("running")} className="bg-green-500 text-white px-3 py-1">Resume</button>
        <button onClick={() => { setStatus("idle"); setTimeLeft(seconds) }} className="bg-red-500 text-white px-3 py-1">Reset</button>
      </div>

      {status === "completed" && <p className="text-red-500 mt-2">Time's up!</p>}
    </div>
  )
}

import { useState } from "react"

export default function UserForm() {
  const [form, setForm] = useState({ name:"", email:"", id:"", password:"" })
  const [errors, setErrors] = useState({})
  const [show, setShow] = useState(false)
  const [submitted, setSubmitted] = useState(null)

  const validate = () => {
    let e = {}
    if (!form.name) e.name = "Required"
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email"
    if (!form.id) e.id = "Required"
    if (!form.password) e.password = "Required"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
  if (!name || !email || !id || !password) {
    alert('All fields are required')
    return
  }
  alert('Form Submitted!')
}


  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">User Form</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        {Object.keys(form).map(key => (
          <div key={key}>
            <input
              type={key==="password" && !show ? "password" : "text"}
              placeholder={key}
              value={form[key]}
              onChange={e => setForm({...form, [key]: e.target.value})}
              className="border p-2 w-full"
            />
            {errors[key] && <p className="text-red-500">{errors[key]}</p>}
          </div>
        ))}
        <button type="button" onClick={() => setShow(!show)}>Show/Hide</button>
        <button className="bg-green-500 text-white px-4 py-2 rounded">Submit</button>
      </form>

      {submitted && <pre className="mt-4">{JSON.stringify(submitted, null, 2)}</pre>}
    </div>
  )
}

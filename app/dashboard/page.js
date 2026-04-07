'use client'

import { useState } from 'react'

export default function Dashboard() {
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [time, setTime] = useState('')

  const submit = async () => {
    await fetch('/api/schedule', {
      method: 'POST',
      body: JSON.stringify({ phone, message, send_at: time })
    })

    alert('Scheduled!')
  }

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl mb-6">WA Scheduler</h1>

      <input placeholder="Phone" className="border p-2 w-full mb-3"
        onChange={(e)=>setPhone(e.target.value)} />

      <textarea placeholder="Message" className="border p-2 w-full mb-3"
        onChange={(e)=>setMessage(e.target.value)} />

      <input type="datetime-local" className="border p-2 w-full mb-3"
        onChange={(e)=>setTime(e.target.value)} />

      <button onClick={submit} className="bg-black text-white px-4 py-2 w-full">
        Schedule
      </button>
    </div>
  )
}

'use client'

import { supabase } from '@/lib/supabaseClient'
import { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')

  const login = async () => {
    await supabase.auth.signInWithOtp({ email })
    alert('Check email kamu')
  }

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="p-6 border rounded-xl">
        <h1 className="text-xl mb-4">Login</h1>
        <input
          className="border p-2 w-full"
          placeholder="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={login} className="mt-3 bg-black text-white px-4 py-2 w-full">
          Login
        </button>
      </div>
    </div>
  )
}

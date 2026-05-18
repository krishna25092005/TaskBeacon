import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SignUp = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        try {
            const res = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}/api/auth/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            })
            const data = await res.json()
            if (!res.ok) throw new Error(data.error || 'Sign up failed')
            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.user))
            navigate('/app')
        } catch (err) {
            if (err.message === 'Failed to fetch' || err.message === 'NetworkError when attempting to fetch resource.') {
                setError(`Cannot reach the backend at ${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}. Is the server running?`)
            } else {
                setError(err.message)
            }
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-zinc-900">
            <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-800 p-8 rounded-lg shadow max-w-md w-full">
                <h2 className="text-2xl mb-4 text-gray-900 dark:text-white">Create Account</h2>
                {error && <div className="mb-3 text-sm text-red-500">{error}</div>}

                <label className="block mb-2 text-sm text-gray-700 dark:text-zinc-300">Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full mb-4 p-2 border rounded bg-white dark:bg-zinc-700" />

                <label className="block mb-2 text-sm text-gray-700 dark:text-zinc-300">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="w-full mb-4 p-2 border rounded bg-white dark:bg-zinc-700" />

                <label className="block mb-2 text-sm text-gray-700 dark:text-zinc-300">Password</label>
                <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required className="w-full mb-4 p-2 border rounded bg-white dark:bg-zinc-700" />

                <button className="w-full py-2 bg-green-600 text-white rounded mb-2">Create account</button>

                <div className="text-sm text-gray-600 dark:text-zinc-300">Already have an account? <Link to="/signin" className="text-blue-600">Sign in</Link></div>
            </form>
        </div>
    )
}

export default SignUp

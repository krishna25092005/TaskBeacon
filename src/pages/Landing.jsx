import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const Landing = () => {
    const [tilt, setTilt] = useState({ x: 0, y: 0 })

    const handleMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width
        const y = (e.clientY - rect.top) / rect.height
        // map to -12..12 deg
        setTilt({ x: (y - 0.5) * 24, y: (x - 0.5) * -24 })
    }

    const reset = () => setTilt({ x: 0, y: 0 })

    return (
        <div className="min-h-screen landing-gradient flex flex-col items-center justify-center py-12 px-6">
            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center py-12">
                <div className="text-slate-900">
                    <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">TaskBeacon — Simple task and project management that scales with your team</h1>
                    <p className="mt-6 text-lg text-slate-700 max-w-xl">Focused tools for planning, tracking and delivering work — without the noise.</p>

                    <div className="mt-8 flex gap-4 items-center">
                        <Link to="/signup" className="px-6 py-3 bg-slate-900 text-white rounded-full font-semibold shadow hover:scale-105 transition">Get Started</Link>
                        <Link to="/signin" className="px-6 py-3 border border-slate-200 text-slate-900 rounded-full font-medium hover:bg-slate-50 transition">Sign in</Link>
                        <button
                            onClick={async () => {
                                const base = import.meta.env.VITE_API_BASE || 'http://localhost:4000'
                                try {
                                    const res = await fetch(`${base}/health`)
                                    if (!res.ok) throw new Error('Health check failed')
                                    const data = await res.json()
                                    toast.success(`Backend reachable: ${data.ok}`)
                                } catch (err) {
                                    toast.error(`Cannot reach backend at ${base}. Is the server running?`)
                                }
                            }}
                            className="px-4 py-2 text-sm border border-slate-200 rounded-md bg-white/0"
                        >Check backend</button>
                    </div>

                    <div className="mt-8 flex gap-6 text-sm text-slate-600">
                        <div className="inline-flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-slate-900 inline-block" /> Trusted by teams
                        </div>
                        <div className="inline-flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-slate-900 inline-block" /> Fast setup
                        </div>
                        <div className="inline-flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-slate-900 inline-block" /> Secure by design
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-center">
                    <div className="w-full max-w-md card-3d floating">
                        <div
                            onMouseMove={handleMove}
                            onMouseLeave={reset}
                            className="card-inner p-6 rounded-3xl shadow-2xl bg-white"
                            style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
                        >
                            <div className="relative overflow-hidden rounded-2xl p-6">
                                <div className="absolute -left-8 -top-8 w-36 h-36 rounded-full bg-slate-100 blur-3xl" />
                                <div className="absolute -right-12 bottom-0 w-44 h-44 rounded-full bg-slate-100 blur-3xl" />

                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-sm text-slate-500">Project</div>
                                        <div className="text-slate-900 font-semibold mt-1">Redesign Website</div>
                                    </div>
                                    <div className="text-sm text-slate-500">Due in 3d</div>
                                </div>

                                <div className="mt-6 grid grid-cols-3 gap-3">
                                    <div className="p-3 bg-slate-50 rounded-lg">
                                        <div className="text-xs text-slate-500">To do</div>
                                        <div className="mt-1 font-medium text-slate-900">6</div>
                                    </div>
                                    <div className="p-3 bg-slate-50 rounded-lg">
                                        <div className="text-xs text-slate-500">In progress</div>
                                        <div className="mt-1 font-medium text-slate-900">3</div>
                                    </div>
                                    <div className="p-3 bg-slate-50 rounded-lg">
                                        <div className="text-xs text-slate-500">Done</div>
                                        <div className="mt-1 font-medium text-slate-900">12</div>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-slate-900 rounded-full" style={{ width: '62%' }} />
                                    </div>
                                    <div className="mt-2 text-xs text-slate-500">62% complete</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl w-full mt-12 bg-white rounded-3xl p-8 glass">
                <h3 className="text-slate-900 text-2xl font-semibold">Features</h3>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-white rounded-lg border">
                        <h4 className="text-slate-900 font-semibold">Realtime collaboration</h4>
                        <p className="mt-2 text-slate-600 text-sm">Work together with teammates, assign tasks and track progress in real time.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg border">
                        <h4 className="text-slate-900 font-semibold">Beautiful analytics</h4>
                        <p className="mt-2 text-slate-600 text-sm">Visualize progress with clean charts and actionable insights.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg border">
                        <h4 className="text-slate-900 font-semibold">Custom workflows</h4>
                        <p className="mt-2 text-slate-600 text-sm">Adapt workflows to your team's needs with flexible project settings.</p>
                    </div>
                </div>

                <div className="mt-8">
                    <h3 className="text-slate-900 text-2xl font-semibold">What teams say</h3>
                    <div className="mt-4 grid md:grid-cols-3 gap-4">
                        <div className="p-4 bg-slate-50 rounded-lg text-slate-900">"Transforms how our team ships." — Design Lead</div>
                        <div className="p-4 bg-slate-50 rounded-lg text-slate-900">"Simple, fast and delightful." — Engineering Manager</div>
                        <div className="p-4 bg-slate-50 rounded-lg text-slate-900">"We love the interactions." — Product Owner</div>
                    </div>
                </div>
            </div>

            <footer className="w-full mt-12 py-8 text-center text-slate-600">
                <div className="max-w-6xl mx-auto">© {new Date().getFullYear()} TaskBeacon — Built with care.</div>
            </footer>
        </div>
    )
}

export default Landing

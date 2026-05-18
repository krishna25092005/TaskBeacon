import { SearchIcon, PanelLeft } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../features/themeSlice'
import { MoonIcon, SunIcon } from 'lucide-react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
import { useEffect, useState, useRef } from 'react'

const Navbar = ({ setIsSidebarOpen }) => {

    const dispatch = useDispatch();
    const { theme } = useSelector(state => state.theme);
    const [user, setUser] = useState(null)
    const [open, setOpen] = useState(false)
    const menuRef = useRef()

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) return
        fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}/api/auth/me`, {
            headers: { Authorization: `Bearer ${token}` }
        }).then(r => r.json()).then(data => {
            if (data.user) setUser(data.user)
        }).catch((err) => {
            console.error('Failed to fetch /api/auth/me', err)
            setUser(null)
        })
    }, [])

    useEffect(() => {
        function onDoc(e) {
            if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false)
        }
        document.addEventListener('click', onDoc)
        return () => document.removeEventListener('click', onDoc)
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
        setOpen(false)
    }

    return (
        <div className="w-full bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 px-6 xl:px-16 py-3 flex-shrink-0">
            <div className="flex items-center justify-between max-w-6xl mx-auto">
                {/* Left section */}
                <div className="flex items-center gap-4 min-w-0 flex-1">
                    {/* Sidebar Trigger */}
                    <button onClick={() => setIsSidebarOpen((prev) => !prev)} className="sm:hidden p-2 rounded-lg transition-colors text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-800" >
                        <PanelLeft size={20} />
                    </button>

                    {/* Search Input */}
                    <div className="relative flex-1 max-w-sm">
                        <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-400 size-3.5" />
                        <input
                            type="text"
                            placeholder="Search projects, tasks..."
                            className="pl-8 pr-4 py-2 w-full bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 rounded-md text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                    </div>
                </div>

                {/* Right section */}
                <div className="flex items-center gap-3">

                    {/* Theme Toggle */}
                    <button onClick={() => dispatch(toggleTheme())} className="size-8 flex items-center justify-center bg-white dark:bg-zinc-800 shadow rounded-lg transition hover:scale-105 active:scale-95">
                        {
                            theme === "light"
                                ? (<MoonIcon className="size-4 text-gray-800 dark:text-gray-200" />)
                                : (<SunIcon className="size-4 text-yellow-400" />)
                        }
                    </button>

                    {/* User Button */}
                    <div className="relative" ref={menuRef}>
                        <button onClick={() => setOpen(o => !o)} className="flex items-center gap-2">
                            <img src={user?.image || assets.profile_img_a} alt="User Avatar" className="size-7 rounded-full cursor-pointer" />
                        </button>

                        {open && (
                            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-800 rounded-lg shadow p-2">
                                {user ? (
                                    <div>
                                        <div className="px-3 py-2 text-sm font-medium">{user.name}</div>
                                        <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-sm text-red-600">Log out</button>
                                    </div>
                                ) : (
                                    <div>
                                        <Link to="/signin" className="block px-3 py-2 text-sm">Sign in</Link>
                                        <Link to="/signup" className="block px-3 py-2 text-sm">Sign up</Link>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar

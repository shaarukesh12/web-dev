import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  Sparkles, 
  Calendar, 
  BarChart3, 
  User,
  Bell,
  X,
  ChevronRight
} from 'lucide-react'
import { useDarkMode } from '../context/DarkModeContext'

const menuItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/generator', label: 'AI Generator', icon: Sparkles },
  { path: '/scheduler', label: 'Scheduler', icon: Calendar },
  { path: '/reminders', label: 'Reminders', icon: Bell },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/profile', label: 'Profile', icon: User },
]

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation()
  const { darkMode } = useDarkMode()

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : '-100%',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={`
          fixed md:static inset-y-0 left-0 z-50
          w-64 sm:w-72 gradient-bg
          shadow-2xl lg:shadow-none
          flex flex-col
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Logo & Close Button */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="p-1.5 sm:p-2 rounded-xl bg-white/20 backdrop-blur-sm flex-shrink-0">
              <Sparkles className="text-white" size={20} />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white font-poppins truncate">
              Social<span className="text-yellow-300">Spark</span>
            </h1>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-white hover:text-yellow-300 transition-colors p-2 hover:bg-white/10 rounded-lg flex-shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path

            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`
                    group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl
                    transition-all duration-200 relative overflow-hidden
                    ${
                      isActive
                        ? 'bg-white/20 text-white shadow-lg'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon 
                      size={20} 
                      className={`transition-transform ${isActive ? 'scale-110' : ''}`}
                    />
                    <span className="font-semibold">{item.label}</span>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-yellow-300 rounded-l-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <ChevronRight 
                    size={16} 
                    className={`transition-transform ${
                      isActive ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  />
                </Link>
              </motion.div>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
            <p className="text-white/80 text-xs mb-2">
              Upgrade to Pro
            </p>
            <button className="w-full py-2 px-4 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg transition-colors text-sm">
              Learn More
            </button>
          </div>
          <p className="text-white/60 text-xs text-center mt-4">
            © 2025 SocialSpark
          </p>
        </div>
      </motion.aside>
    </>
  )
}
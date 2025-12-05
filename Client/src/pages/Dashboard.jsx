import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Calendar, BarChart3, TrendingUp, ArrowUpRight, Clock, Users, Zap, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { apiGet } from '../api/client'
import { useAuth } from '../context/AuthContext'

const quickActions = [
  { label: 'Generate New Post', icon: Sparkles, link: '/generator', color: 'from-indigo-500 to-purple-600' },
  { label: 'Schedule Content', icon: Calendar, link: '/scheduler', color: 'from-purple-500 to-pink-500' },
  { label: 'View Analytics', icon: BarChart3, link: '/analytics', color: 'from-blue-500 to-cyan-500' },
]

function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
  return num.toString()
}

function timeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000)
  if (seconds < 60) return `${seconds} seconds ago`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
  const days = Math.floor(hours / 24)
  return `${days} ${days === 1 ? 'day' : 'days'} ago`
}

export default function Dashboard() {
  const { user } = useAuth()
  const [quote, setQuote] = useState(null)
  const [quoteError, setQuoteError] = useState('')
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState([
    { title: 'Posts Generated', value: '0', change: '+0%', changeType: 'positive', icon: Sparkles, gradient: 'from-indigo-500 to-blue-500', link: '/generator' },
    { title: 'Scheduled Posts', value: '0', change: '+0%', changeType: 'positive', icon: Calendar, gradient: 'from-purple-500 to-pink-500', link: '/scheduler' },
    { title: 'Total Engagement', value: '0', change: '+0%', changeType: 'positive', icon: BarChart3, gradient: 'from-violet-500 to-purple-500', link: '/analytics' },
    { title: 'Growth Rate', value: '0%', change: '+0%', changeType: 'positive', icon: TrendingUp, gradient: 'from-blue-500 to-cyan-500', link: '/analytics' },
  ])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const res = await fetch('https://api.quotable.io/random?tags=inspirational')
        if (!res.ok) throw new Error('Failed to load quote')
        const data = await res.json()
        if (mounted) setQuote({ content: data.content, author: data.author })
      } catch (e) {
        if (mounted) setQuoteError('Make every post count today!')
      }
    })()
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const postsData = await apiGet('/api/posts')
        if (!mounted) return
        setPosts(postsData || [])
        const totalPosts = postsData.length
        const totalLikes = postsData.reduce((sum, p) => sum + (p.likes || 0), 0)
        const avgLikes = totalPosts > 0 ? Math.round(totalLikes / totalPosts) : 0
        const growth = totalPosts > 0 ? Math.min(100, Math.round((totalLikes / totalPosts) * 10)) : 0
        setStats([
          { title: 'Posts Generated', value: formatNumber(totalPosts), change: '+0%', changeType: 'positive', icon: Sparkles, gradient: 'from-indigo-500 to-blue-500', link: '/generator' },
          { title: 'Scheduled Posts', value: formatNumber(totalPosts), change: '+0%', changeType: 'positive', icon: Calendar, gradient: 'from-purple-500 to-pink-500', link: '/scheduler' },
          { title: 'Total Engagement', value: formatNumber(totalLikes), change: '+0%', changeType: 'positive', icon: BarChart3, gradient: 'from-violet-500 to-purple-500', link: '/analytics' },
          { title: 'Growth Rate', value: `${growth}%`, change: '+0%', changeType: 'positive', icon: TrendingUp, gradient: 'from-blue-500 to-cyan-500', link: '/analytics' },
        ])
      } catch (err) {
        console.error('Failed to load posts:', err)
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-5 pb-2 sm:pb-3">
      {/* Daily Quote */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 p-3 sm:p-4 min-h-[calc(100vh-48px)] sm:min-h-[calc(100vh-56px)] flex items-center"
      >
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-indigo-600 text-white"><Quote size={18} /></div>
          <div className="flex-1 min-w-0">
            <p className="text-sm sm:text-base text-gray-800 dark:text-gray-100 leading-relaxed">
              {quote?.content || quoteError}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
              {quote?.author ? `— ${quote.author}` : '— SocialSpark'}
            </p>
          </div>
        </div>
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-full blur-2xl" />
      </motion.div>
      {/* Welcome Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative -mt-2 sm:-mt-3 overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-600 rounded-lg sm:rounded-xl shadow-2xl p-3 sm:p-4 lg:p-5 text-white"
      >
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
            <span className="text-2xl sm:text-3xl">👋</span>
            <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold font-poppins">
              Welcome back, <span className="text-yellow-300">{user?.name || 'User'}</span>!
            </h1>
          </div>
          <p className="text-xs sm:text-sm lg:text-base text-indigo-100 mb-3 sm:mb-4 max-w-2xl">
            Here's what's happening with your social media content today. Generate, schedule, and analyze your posts all in one place.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <Link
                  key={action.label}
                  to={action.link}
                  className="group flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all duration-200 transform hover:scale-105 text-xs sm:text-sm"
                >
                  <Icon size={16} className="sm:w-4 sm:h-4" />
                  <span className="font-semibold whitespace-nowrap">{action.label}</span>
                  <ArrowUpRight size={12} className="sm:w-3 sm:h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              )
            })}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 sm:w-48 h-32 sm:h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-24 sm:w-36 h-24 sm:h-36 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Link key={stat.title} to={stat.link}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg hover:shadow-2xl p-3 sm:p-4 border border-gray-200 dark:border-gray-800 transition-all duration-300 overflow-hidden cursor-pointer"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-10 group-hover:opacity-20 transition-opacity blur-2xl" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <div className={`p-2 sm:p-2.5 rounded-lg sm:rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="text-white" size={20} />
                    </div>
                    <span className={`text-xs sm:text-sm font-semibold flex items-center gap-1 ${
                      stat.changeType === 'positive' 
                        ? 'text-green-600 dark:text-green-400' 
                        : 'text-red-600 dark:text-red-400'
                    }`}>
                      <TrendingUp size={12} />
                      {stat.change}
                    </span>
                  </div>
                  <h3 className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium mb-1">
                    {stat.title}
                  </h3>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </p>
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <span>View details</span>
                    <ArrowUpRight size={12} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </motion.div>
            </Link>
          )
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 lg:p-5 border border-gray-200 dark:border-gray-800"
        >
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white font-poppins flex items-center gap-2">
              <Clock size={20} className="text-indigo-600" />
              Recent Activity
            </h2>
            <Link 
              to="/analytics"
              className="text-xs sm:text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 font-medium flex items-center gap-1"
            >
              View all
              <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="space-y-2 sm:space-y-3">
            {loading ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">Loading activities...</p>
            ) : posts.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No posts yet. Create your first post to get started!</p>
            ) : (
              posts.slice(0, 5).map((post, index) => {
                const postContent = post.content?.substring(0, 50) + (post.content?.length > 50 ? '...' : '') || 'New post created'
                return (
                  <motion.div
                    key={post._id || index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-800 dark:to-gray-800/50 hover:shadow-md transition-all border border-gray-200 dark:border-gray-700 group"
                  >
                    <div className="p-1.5 sm:p-2 rounded-lg bg-white dark:bg-gray-900 shadow-sm group-hover:scale-110 transition-transform flex-shrink-0">
                      <Sparkles size={18} className="text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white truncate">
                        {postContent}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        {post.createdAt ? timeAgo(post.createdAt) : 'Recently'}
                        {post.likes > 0 && ` • ${post.likes} likes`}
                      </p>
                    </div>
                    <span className="px-2 sm:px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 whitespace-nowrap flex-shrink-0">
                      post
                    </span>
                  </motion.div>
                )
              })
            )}
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 lg:p-5 border border-indigo-200 dark:border-indigo-800"
        >
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
              <Zap className="text-white" size={18} />
            </div>
            <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white font-poppins">
              Quick Stats
            </h2>
          </div>
          <div className="space-y-3 sm:space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">This Week</span>
                <span className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  {posts.length > 0 ? Math.min(100, Math.round((posts.length / 10) * 100)) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, Math.round((posts.length / 10) * 100))}%` }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 h-1.5 sm:h-2 rounded-full"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Engagement Rate</span>
                <span className="text-xs sm:text-sm font-semibold text-green-600 dark:text-green-400">
                  {posts.length > 0 ? Math.min(100, Math.round((posts.reduce((sum, p) => sum + (p.likes || 0), 0) / posts.length) * 10)) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, Math.round((posts.reduce((sum, p) => sum + (p.likes || 0), 0) / Math.max(1, posts.length)) * 10))}%` }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 h-1.5 sm:h-2 rounded-full"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Content Quality</span>
                <span className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {posts.length > 0 ? Math.min(100, Math.round((posts.filter(p => p.content && p.content.length > 20).length / posts.length) * 100)) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, Math.round((posts.filter(p => p.content && p.content.length > 20).length / Math.max(1, posts.length)) * 100))}%` }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="bg-gradient-to-r from-blue-500 to-cyan-600 h-1.5 sm:h-2 rounded-full"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
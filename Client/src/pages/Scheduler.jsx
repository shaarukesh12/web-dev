import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Plus, Clock, CheckCircle2, Edit, Trash2, Twitter, Facebook, Linkedin, Instagram } from 'lucide-react'

const scheduledPosts = [
  {
    id: 1,
    content: 'Excited to announce our new product launch! 🚀 This revolutionary tool will transform how you manage your social media.',
    platform: 'Twitter',
    platformIcon: Twitter,
    date: '2025-01-20',
    time: '10:00 AM',
    status: 'scheduled',
    engagement: '2.3K views',
  },
  {
    id: 2,
    content: 'Check out our latest blog post on social media trends for 2025. Learn how to stay ahead of the curve...',
    platform: 'LinkedIn',
    platformIcon: Linkedin,
    date: '2025-01-21',
    time: '2:30 PM',
    status: 'scheduled',
    engagement: '1.8K views',
  },
  {
    id: 3,
    content: 'Weekly roundup: Top 5 marketing tips for 2025. Share your thoughts in the comments!',
    platform: 'Facebook',
    platformIcon: Facebook,
    date: '2025-01-22',
    time: '9:00 AM',
    status: 'scheduled',
    engagement: '3.1K views',
  },
  {
    id: 4,
    content: 'Behind the scenes: See how we create amazing content! 📸 Follow for more insights.',
    platform: 'Instagram',
    platformIcon: Instagram,
    date: '2025-01-23',
    time: '3:00 PM',
    status: 'scheduled',
    engagement: '4.2K views',
  },
]

const platformColors = {
  Twitter: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
  LinkedIn: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300',
  Facebook: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
  Instagram: 'bg-pink-100 dark:bg-pink-900 text-pink-700 dark:text-pink-300',
}

export default function Scheduler() {
  const [posts, setPosts] = useState(scheduledPosts)
  const [selectedDate, setSelectedDate] = useState(null)

  const getDaysInMonth = () => {
    const days = []
    const today = new Date()
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay()
    
    for (let i = 0; i < firstDay; i++) {
      days.push(null)
    }
    
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i)
    }
    
    return days
  }

  const monthName = new Date().toLocaleString('default', { month: 'long', year: 'numeric' })
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-5 pb-2 sm:pb-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-600 rounded-lg sm:rounded-xl shadow-2xl p-4 sm:p-5 lg:p-6 text-white"
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white/20 backdrop-blur-sm w-fit">
              <Calendar className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold font-poppins">
                Content Scheduler
              </h1>
              <p className="text-xs sm:text-sm text-indigo-100 mt-0.5">
                Plan and schedule your social media posts in advance
              </p>
            </div>
          </div>
          <button className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg sm:rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg text-xs sm:text-sm">
            <Plus size={16} className="sm:w-4 sm:h-4" />
            <span className="whitespace-nowrap">Schedule Post</span>
          </button>
        </div>
        <div className="absolute top-0 right-0 w-24 sm:w-48 h-24 sm:h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
        {/* Calendar View */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-800"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-2">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white font-poppins">
              {monthName}
            </h2>
            <div className="flex gap-2">
              <button className="px-2.5 sm:px-3 py-1.5 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-xs sm:text-sm font-medium">
                Previous
              </button>
              <button className="px-2.5 sm:px-3 py-1.5 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-xs sm:text-sm font-medium">
                Next
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-2 sm:mb-3">
            {dayNames.map((day) => (
              <div
                key={day}
                className="text-center text-xs sm:text-sm font-bold text-gray-600 dark:text-gray-400 py-1 sm:py-2"
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {getDaysInMonth().map((day, index) => {
              const isToday = day === new Date().getDate()
              const hasPost = posts.some(p => {
                const postDate = new Date(p.date).getDate()
                return postDate === day
              })
              
              return (
                <button
                  key={index}
                  onClick={() => day && setSelectedDate(day)}
                  className={`aspect-square border-2 rounded-lg sm:rounded-xl transition-all text-xs sm:text-sm ${
                    isToday
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 font-bold text-indigo-600 dark:text-indigo-400'
                      : hasPost
                      ? 'border-purple-300 dark:border-purple-700 bg-purple-50 dark:bg-purple-900/20 hover:border-purple-400'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800'
                  } ${!day ? 'border-transparent' : ''}`}
                  disabled={!day}
                >
                  {day && (
                    <div className="flex flex-col items-center justify-center h-full">
                      <span>{day}</span>
                      {hasPost && (
                        <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-purple-500 mt-0.5"></div>
                      )}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3 sm:space-y-4"
        >
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 border border-indigo-200 dark:border-indigo-800">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3">
              Schedule Overview
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">This Week</span>
                  <span className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400">{posts.length}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-1.5 sm:h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">This Month</span>
                  <span className="text-xs sm:text-sm font-semibold text-purple-600 dark:text-purple-400">24</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-600 h-1.5 sm:h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-800">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3">
              Platform Distribution
            </h3>
            <div className="space-y-2">
              {['Twitter', 'LinkedIn', 'Facebook', 'Instagram'].map((platform) => {
                const count = posts.filter(p => p.platform === platform).length
                return (
                  <div key={platform} className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-400">{platform}</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scheduled Posts List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-800"
      >
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white font-poppins">
            Upcoming Posts
          </h2>
          <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            {posts.length} scheduled
          </span>
        </div>
        <div className="space-y-2 sm:space-y-3">
          {posts.map((post, index) => {
            const PlatformIcon = post.platformIcon
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="group p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-800 dark:to-gray-800/50 hover:shadow-xl hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <div className={`p-1.5 rounded-lg ${platformColors[post.platform]}`}>
                        <PlatformIcon size={16} />
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${platformColors[post.platform]}`}>
                        {post.platform}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 flex items-center gap-1">
                        <CheckCircle2 size={10} />
                        {post.status}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-gray-900 dark:text-white mb-2 font-medium leading-relaxed line-clamp-2">
                      {post.content}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        <span className="font-medium">{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={14} />
                        <span className="font-medium">{post.time}</span>
                      </div>
                      <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                        {post.engagement}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                    <button className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors">
                      <Edit size={16} />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
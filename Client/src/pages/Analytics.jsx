import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, Heart, Share2, MessageCircle, Eye, ArrowUpRight } from 'lucide-react'

const analyticsData = [
  { label: 'Mon', posts: 12, engagement: 450, views: 3200 },
  { label: 'Tue', posts: 19, engagement: 620, views: 4100 },
  { label: 'Wed', posts: 15, engagement: 580, views: 3800 },
  { label: 'Thu', posts: 23, engagement: 890, views: 5200 },
  { label: 'Fri', posts: 18, engagement: 720, views: 4500 },
  { label: 'Sat', posts: 14, engagement: 650, views: 3900 },
  { label: 'Sun', posts: 20, engagement: 850, views: 4800 },
]

const metrics = [
  { title: 'Total Posts', value: '1,234', change: '+12%', icon: BarChart3, color: 'from-indigo-500 to-blue-500' },
  { title: 'Total Engagement', value: '89.2K', change: '+23%', icon: Heart, color: 'from-red-500 to-pink-500' },
  { title: 'Shares', value: '4.5K', change: '+18%', icon: Share2, color: 'from-green-500 to-emerald-500' },
  { title: 'Comments', value: '12.3K', change: '+15%', icon: MessageCircle, color: 'from-purple-500 to-violet-500' },
  { title: 'Total Views', value: '256K', change: '+28%', icon: Eye, color: 'from-blue-500 to-cyan-500' },
  { title: 'Followers', value: '45.2K', change: '+8%', icon: Users, color: 'from-orange-500 to-red-500' },
]

export default function Analytics() {
  const maxEngagement = Math.max(...analyticsData.map(d => d.engagement))

  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-5 pb-2 sm:pb-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-600 rounded-lg sm:rounded-xl shadow-2xl p-4 sm:p-5 lg:p-6 text-white"
      >
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
            <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white/20 backdrop-blur-sm w-fit">
              <BarChart3 className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold font-poppins">
                Analytics Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-indigo-100 mt-0.5">
                Track your social media performance and engagement metrics
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-24 sm:w-48 h-24 sm:h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg hover:shadow-2xl p-3 sm:p-4 border border-gray-200 dark:border-gray-800 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br opacity-10 group-hover:opacity-20 transition-opacity blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <div className={`p-2 sm:p-2.5 rounded-lg sm:rounded-xl bg-gradient-to-br ${metric.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white" size={20} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-green-600 dark:text-green-400 flex items-center gap-1">
                    <TrendingUp size={12} />
                    {metric.change}
                  </span>
                </div>
                <h3 className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium mb-1">
                  {metric.title}
                </h3>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  {metric.value}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        {/* Engagement Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-800"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-2">
            <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white font-poppins">
                Weekly Engagement
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                Engagement metrics over the past week
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm bg-green-50 dark:bg-green-900/20 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg">
              <TrendingUp size={14} className="text-green-600 dark:text-green-400" />
              <span className="font-semibold text-green-600 dark:text-green-400">+23.5%</span>
              <span className="text-gray-600 dark:text-gray-400 hidden sm:inline">vs last week</span>
            </div>
          </div>
          <div className="flex items-end justify-between gap-1 sm:gap-2 h-48 sm:h-64">
            {analyticsData.map((data, index) => {
              const height = (data.engagement / maxEngagement) * 100
              return (
                <div key={data.label} className="flex-1 flex flex-col items-center gap-1 sm:gap-2 group">
                  <div className="w-full flex flex-col items-center justify-end h-full relative">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="w-full bg-gradient-to-t from-indigo-500 via-purple-500 to-violet-600 rounded-t-lg sm:rounded-t-xl hover:from-indigo-600 hover:via-purple-600 hover:to-violet-700 transition-all cursor-pointer relative group-hover:shadow-lg"
                    >
                      <div className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 dark:bg-gray-800 text-white text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg whitespace-nowrap shadow-lg">
                        <div className="font-semibold">{data.engagement}</div>
                        <div className="text-xs text-gray-300">engagements</div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900 dark:border-t-gray-800"></div>
                      </div>
                    </motion.div>
                  </div>
                  <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                    {data.label}
                  </span>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Views Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-800"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-2">
            <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white font-poppins">
                Post Views
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                View count throughout the week
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm bg-blue-50 dark:bg-blue-900/20 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg">
              <Eye size={14} className="text-blue-600 dark:text-blue-400" />
              <span className="font-semibold text-blue-600 dark:text-blue-400">+28%</span>
            </div>
          </div>
          <div className="space-y-2 sm:space-y-3">
            {analyticsData.map((data, index) => {
              const maxViews = Math.max(...analyticsData.map(d => d.views))
              const percentage = (data.views / maxViews) * 100
              return (
                <motion.div
                  key={data.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-gray-700 dark:text-gray-300">{data.label}</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{data.views.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ delay: 0.9 + index * 0.1, duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Top Performing Posts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white dark:bg-gray-900 rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-800"
      >
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white font-poppins">
            Top Performing Posts
          </h2>
          <button className="flex items-center gap-1.5 text-xs sm:text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 font-medium">
            View all
            <ArrowUpRight size={14} />
          </button>
        </div>
        <div className="space-y-2 sm:space-y-3">
          {[
            { content: 'New product launch announcement', engagement: '12.5K', platform: 'Twitter', trend: '+45%', views: '89K' },
            { content: 'Industry insights blog post', engagement: '8.9K', platform: 'LinkedIn', trend: '+32%', views: '67K' },
            { content: 'Customer success story', engagement: '6.2K', platform: 'Facebook', trend: '+28%', views: '54K' },
            { content: 'Behind the scenes content', engagement: '5.8K', platform: 'Instagram', trend: '+21%', views: '43K' },
          ].map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="group p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-800 dark:to-gray-800/50 hover:shadow-xl hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5 sm:mb-2">
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300">
                      {post.platform}
                    </span>
                    <span className="text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1">
                      <TrendingUp size={10} />
                      {post.trend}
                    </span>
                  </div>
                  <p className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {post.content}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    <div>
                      <p className="text-lg sm:text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                        {post.engagement}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">engagement</p>
                    </div>
                    <div>
                      <p className="text-lg sm:text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {post.views}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">views</p>
                    </div>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 sm:p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 flex-shrink-0">
                  <ArrowUpRight size={18} className="text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
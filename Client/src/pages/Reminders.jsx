import { motion } from 'framer-motion'
import { Bell, Plus } from 'lucide-react'

export default function Reminders() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-600 text-white"><Bell size={18} /></div>
            <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Reminders</h1>
          </div>
          <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold">
            <Plus size={16} /> New Reminder
          </button>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Stay on top of your posts with scheduled reminders.</p>
      </motion.div>

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-5">
        <p className="text-sm text-gray-500 dark:text-gray-400">No reminders yet. Create your first one to get started.</p>
      </div>
    </div>
  )
}



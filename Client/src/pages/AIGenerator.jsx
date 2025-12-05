import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Copy, Share2, Download, Trash2, Wand2 } from 'lucide-react'

export default function AIGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [platform, setPlatform] = useState('instagram')
  const [tone, setTone] = useState('professional')
  const [length, setLength] = useState('medium')

  const templates = [
    { id: 1, name: 'Instagram Caption', icon: '📸', description: 'Engaging captions for Instagram posts' },
    { id: 2, name: 'Twitter Thread', icon: '𝕏', description: 'Viral Twitter thread content' },
    { id: 3, name: 'LinkedIn Post', icon: '💼', description: 'Professional LinkedIn content' },
    { id: 4, name: 'TikTok Script', icon: '🎬', description: 'Short-form video scripts' },
    { id: 5, name: 'Blog Post', icon: '📝', description: 'Long-form blog content' },
    { id: 6, name: 'Email Campaign', icon: '📧', description: 'Email marketing content' },
  ]

  const handleGenerate = async () => {
    if (!selectedTemplate) {
      alert('Please select a template')
      return
    }
    
    setIsGenerating(true)
    try {
      // Simulate API call
      setTimeout(() => {
        setGeneratedContent(
          `Generated ${selectedTemplate.name} content:\n\nThis is sample generated content for ${platform} platform with a ${tone} tone and ${length} length. Your AI-powered content will appear here with customized messaging tailored to your audience.`
        )
        setIsGenerating(false)
      }, 2000)
    } catch (err) {
      console.error('Generation failed:', err)
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-6 pb-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 rounded-xl shadow-2xl p-6 lg:p-8 text-white"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-lg bg-white/20 backdrop-blur-sm w-fit">
              <Wand2 className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold font-poppins">AI Content Generator</h1>
              <p className="text-indigo-100 mt-1">Create engaging social media content powered by artificial intelligence</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Templates */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 h-fit sticky top-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-poppins">Choose a Template</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {templates.map((template) => (
                <motion.button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template)}
                  whileHover={{ scale: 1.02 }}
                  className={`w-full p-4 rounded-lg text-left transition-all border-2 ${
                    selectedTemplate?.id === template.id
                      ? 'bg-indigo-100 dark:bg-indigo-900 border-indigo-600 dark:border-indigo-400'
                      : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-indigo-400'
                  }`}
                >
                  <div className="text-2xl mb-2">{template.icon}</div>
                  <div className="font-semibold text-gray-900 dark:text-white">{template.name}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{template.description}</div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Generator & Output */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Settings */}
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 font-poppins">Customization</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Platform</label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="instagram">Instagram</option>
                  <option value="twitter">Twitter</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="tiktok">TikTok</option>
                  <option value="facebook">Facebook</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Tone</label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="professional">Professional</option>
                  <option value="casual">Casual</option>
                  <option value="funny">Funny</option>
                  <option value="inspirational">Inspirational</option>
                  <option value="educational">Educational</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Length</label>
                <select
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="short">Short</option>
                  <option value="medium">Medium</option>
                  <option value="long">Long</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !selectedTemplate}
              className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate Content
                </>
              )}
            </button>
          </div>

          {/* Output */}
          {generatedContent && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white font-poppins">Generated Content</h2>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" title="Copy">
                    <Copy size={20} className="text-gray-600 dark:text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" title="Share">
                    <Share2 size={20} className="text-gray-600 dark:text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" title="Download">
                    <Download size={20} className="text-gray-600 dark:text-gray-400" />
                  </button>
                  <button 
                    onClick={() => setGeneratedContent('')}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" 
                    title="Clear"
                  >
                    <Trash2 size={20} className="text-gray-600 dark:text-gray-400" />
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 min-h-32">
                <p className="text-gray-900 dark:text-white whitespace-pre-wrap font-medium">
                  {generatedContent}
                </p>
              </div>

              <div className="mt-4 flex gap-3">
                <button className="flex-1 px-4 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
                  Use This Content
                </button>
                <button 
                  onClick={() => handleGenerate()}
                  className="flex-1 px-4 py-2.5 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 font-semibold rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"
                >
                  Generate Another
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
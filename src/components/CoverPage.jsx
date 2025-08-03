import { motion } from 'framer-motion'
import {
  Calendar,
  Mail,
  Shield,
  Target,
  Zap,
  Globe,
  TrendingUp,
  DollarSign
} from 'lucide-react'

// 封面页不需要PageHeader，保持原有的全屏设计

const CoverPage = ({ onAuthRequired, isAuthenticated }) => {
  const keyHighlights = [
    {
      icon: DollarSign,
      title: '50万美元',
      subtitle: '融资需求',
      color: 'from-success-400 to-success-600'
    },
    {
      icon: Globe,
      title: '墨西哥市场',
      subtitle: '87.95亿美元SaaS规模',
      color: 'from-accent-400 to-accent-600'
    },
    {
      icon: TrendingUp,
      title: '32倍回报',
      subtitle: '4年预期投资回报',
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      icon: Zap,
      title: 'AI驱动',
      subtitle: '智能收银SaaS',
      color: 'from-warning-400 to-warning-600'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 border border-accent-500/20 rounded-full"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 border border-secondary-500/20 rounded-full"
        />
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10 max-w-4xl mx-auto px-6"
      >
        {/* Logo and Title */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="mb-8"
        >
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-accent-500 to-secondary-500 rounded-2xl flex items-center justify-center shadow-glow animate-glow">
            <Target className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-white mb-4 bg-gradient-to-r from-accent-400 via-white to-secondary-400 bg-clip-text text-transparent">
            Zicash
          </h1>
          <h2 className="text-2xl font-semibold text-accent-300 mb-2">
            墨西哥轻量化智能收银SaaS项目
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            帮助墨西哥商家解决库存准确性不足、中小商户数字化程度低、管理效率有限等问题
          </p>
        </motion.div>

        {/* Key Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {keyHighlights.map((highlight, index) => {
            const Icon = highlight.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-6 text-center hover:border-accent-500/40 transition-all duration-300"
              >
                <div className={`w-12 h-12 mx-auto mb-4 bg-gradient-to-r ${highlight.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{highlight.title}</h3>
                <p className="text-sm text-gray-400">{highlight.subtitle}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-accent-400" />
              <div>
                <p className="text-sm text-gray-400">撰写日期</p>
                <p className="text-white font-medium">2025年8月3日</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-accent-400" />
              <div>
                <p className="text-sm text-gray-400">联系方式</p>
                <p className="text-white font-medium">汤致远 - 创始人</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-accent-400" />
              <div>
                <p className="text-sm text-gray-400">保密声明</p>
                <p className="text-white font-medium">机密文件</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
          className="text-center"
        >
          <p className="text-gray-400 mb-6">
            本投资计划书为机密文件，仅供指定投资人参考，未经书面许可不得传播
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (!isAuthenticated) {
                onAuthRequired()
              }
            }}
            className="bg-gradient-to-r from-accent-500 to-secondary-500 text-white px-8 py-3 rounded-full font-semibold shadow-glow hover:shadow-glow-lg transition-all duration-300 cursor-pointer border-none outline-none"
          >
            {isAuthenticated ? '继续浏览项目详情' : '开始探索项目详情'}
          </motion.button>

          {/* Password Hint */}
          {!isAuthenticated && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="mt-4 text-center"
            >
              <div className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-lg px-4 py-3 inline-block">
                <div className="flex items-center space-x-2 text-sm text-gray-300">
                  <Shield className="w-4 h-4 text-accent-400" />
                  <span>此文档需要密码验证才能访问</span>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  点击上方按钮输入访问密码
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-20 w-4 h-4 bg-accent-500 rounded-full opacity-60"
      />
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 right-20 w-6 h-6 bg-secondary-500 rounded-full opacity-40"
      />
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/2 right-10 w-3 h-3 bg-warning-500 rounded-full opacity-50"
      />
    </div>
  )
}

export default CoverPage

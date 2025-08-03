import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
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
import LanguageSwitcher from './LanguageSwitcher'

const CoverPage = ({ onAuthRequired, isAuthenticated }) => {
  const { t } = useTranslation()

  const keyHighlights = [
    {
      icon: DollarSign,
      title: t('cover.highlights.funding.title'),
      subtitle: t('cover.highlights.funding.subtitle'),
      color: 'from-success-400 to-success-600'
    },
    {
      icon: Globe,
      title: t('cover.highlights.market.title'),
      subtitle: t('cover.highlights.market.subtitle'),
      color: 'from-accent-400 to-accent-600'
    },
    {
      icon: TrendingUp,
      title: t('cover.highlights.returns.title'),
      subtitle: t('cover.highlights.returns.subtitle'),
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      icon: Zap,
      title: t('cover.highlights.technology.title'),
      subtitle: t('cover.highlights.technology.subtitle'),
      color: 'from-warning-400 to-warning-600'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden">
      {/* Language Switcher */}
      <div className="absolute top-6 right-6 z-50">
        <LanguageSwitcher />
      </div>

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
            {t('cover.title')}
          </h1>
          <h2 className="text-2xl font-semibold text-accent-300 mb-2">
            {t('cover.subtitle')}
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            {t('cover.description')}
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
                <p className="text-sm text-gray-400">{t('cover.companyInfo.date')}</p>
                <p className="text-white font-medium">{t('cover.companyInfo.dateValue')}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-accent-400" />
              <div>
                <p className="text-sm text-gray-400">{t('cover.companyInfo.contact')}</p>
                <p className="text-white font-medium">{t('cover.companyInfo.contactValue')}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-accent-400" />
              <div>
                <p className="text-sm text-gray-400">{t('cover.companyInfo.confidential')}</p>
                <p className="text-white font-medium">{t('cover.companyInfo.confidentialValue')}</p>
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
            {t('cover.disclaimer')}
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
            {isAuthenticated ? t('cover.continueReading') : t('cover.startExploring')}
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
                  <span>{t('auth.securityNote')}</span>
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

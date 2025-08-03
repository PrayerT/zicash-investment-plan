import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Target,
  Heart,
  Users,
  Award,
  Globe,
  Zap,
  TrendingUp,
  Building2
} from 'lucide-react'

const CompanyIntroduction = () => {
  const { t } = useTranslation()

  const founders = [
    {
      name: t('company.founders.tangzhiyuan.name'),
      role: t('company.founders.tangzhiyuan.role'),
      title: t('company.founders.tangzhiyuan.title'),
      description: t('company.founders.tangzhiyuan.description'),
      avatar: '🚀'
    },
    {
      name: t('company.founders.sunbowen.name'),
      role: t('company.founders.sunbowen.role'),
      title: t('company.founders.sunbowen.title'),
      description: t('company.founders.sunbowen.description'),
      avatar: '💼'
    }
  ]

  const values = [
    {
      icon: Target,
      title: t('company.values.mission.title'),
      description: t('company.values.mission.description'),
      color: 'from-accent-400 to-accent-600'
    },
    {
      icon: Heart,
      title: t('company.values.vision.title'),
      description: t('company.values.vision.description'),
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      icon: Zap,
      title: t('company.values.values.title'),
      description: t('company.values.values.description'),
      color: 'from-warning-400 to-warning-600'
    }
  ]

  const achievements = [
    {
      icon: Users,
      metric: t('company.achievements.devices.metric'),
      description: t('company.achievements.devices.description'),
      color: 'text-accent-400'
    },
    {
      icon: TrendingUp,
      metric: t('company.achievements.revenue.metric'),
      description: t('company.achievements.revenue.description'),
      color: 'text-success-400'
    },
    {
      icon: Award,
      metric: t('company.achievements.profitability.metric'),
      description: t('company.achievements.profitability.description'),
      color: 'text-warning-400'
    },
    {
      icon: Building2,
      metric: t('company.achievements.experience.metric'),
      description: t('company.achievements.experience.description'),
      color: 'text-secondary-400'
    }
  ]

  return (
    <div className="space-y-12 pb-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-white mb-4">
          {t('company.title')}
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          {t('company.subtitle')}
        </p>
      </motion.div>

      {/* Mission & Vision */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {values.map((value, index) => {
          const Icon = value.icon
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8 text-center hover:border-accent-500/40 transition-all duration-300"
            >
              <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-r ${value.color} rounded-xl flex items-center justify-center shadow-glow`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
              <p className="text-gray-300 leading-relaxed">{value.description}</p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Founders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('company.founders.title')}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {founders.map((founder, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-900/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="text-4xl">{founder.avatar}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">{founder.name}</h3>
                  <p className="text-accent-400 font-medium mb-2">{founder.role}</p>
                  <p className="text-secondary-400 text-sm font-medium mb-3">{founder.title}</p>
                  <p className="text-gray-300 text-sm leading-relaxed">{founder.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-accent-500/10 to-secondary-500/10 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('company.achievements.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="mb-4">
                  <Icon className={`w-12 h-12 mx-auto ${achievement.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{achievement.metric}</h3>
                <p className="text-gray-300 text-sm">{achievement.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Company Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8 text-center"
      >
        <Globe className="w-16 h-16 mx-auto mb-6 text-accent-400" />
        <h2 className="text-2xl font-bold text-white mb-4">{t('company.status.title')}</h2>
        <p className="text-gray-300 mb-4">{t('company.status.companyName')}</p>
        <p className="text-sm text-gray-400">{t('company.status.description')}</p>
      </motion.div>
    </div>
  )
}

export default CompanyIntroduction

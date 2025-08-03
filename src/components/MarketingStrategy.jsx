import { motion } from 'framer-motion'
import {
  Target,
  Users,
  Megaphone,
  Globe,
  MessageCircle,
  Video,
  Share2,
  TrendingUp,
  MapPin,
  Handshake,
  Search,
  UserCheck
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const MarketingStrategy = () => {
  const { t } = useTranslation()
  const entryStrategy = [
    {
      icon: MapPin,
      title: t('marketing.entryStrategy.chineseBusinessArea.title'),
      description: t('marketing.entryStrategy.chineseBusinessArea.description'),
      priority: 'high',
      color: 'from-accent-400 to-accent-600'
    },
    {
      icon: Users,
      title: t('marketing.entryStrategy.mexicanSME.title'),
      description: t('marketing.entryStrategy.mexicanSME.description'),
      priority: 'high',
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      icon: Target,
      title: t('marketing.entryStrategy.verticalPenetration.title'),
      description: t('marketing.entryStrategy.verticalPenetration.description'),
      priority: 'medium',
      color: 'from-warning-400 to-warning-600'
    }
  ]

  const channels = [
    {
      icon: Handshake,
      title: t('marketing.channelStrategy.chineseChamber.title'),
      description: t('marketing.channelStrategy.chineseChamber.description'),
      tactics: t('marketing.channelStrategy.chineseChamber.tactics', { returnObjects: true }),
      color: 'text-accent-400'
    },
    {
      icon: TrendingUp,
      title: t('marketing.channelStrategy.industryEvents.title'),
      description: t('marketing.channelStrategy.industryEvents.description'),
      tactics: t('marketing.channelStrategy.industryEvents.tactics', { returnObjects: true }),
      color: 'text-success-400'
    },
    {
      icon: Search,
      title: t('marketing.channelStrategy.onlineMarketing.title'),
      description: t('marketing.channelStrategy.onlineMarketing.description'),
      tactics: t('marketing.channelStrategy.onlineMarketing.tactics', { returnObjects: true }),
      color: 'text-warning-400'
    },
    {
      icon: UserCheck,
      title: t('marketing.channelStrategy.fieldMarketing.title'),
      description: t('marketing.channelStrategy.fieldMarketing.description'),
      tactics: t('marketing.channelStrategy.fieldMarketing.tactics', { returnObjects: true }),
      color: 'text-secondary-400'
    }
  ]

  const socialMedia = [
    {
      platform: t('marketing.socialMedia.whatsapp.platform'),
      usage: t('marketing.socialMedia.whatsapp.usage'),
      strategy: t('marketing.socialMedia.whatsapp.strategy'),
      icon: '💬',
      color: 'from-success-400 to-success-600'
    },
    {
      platform: t('marketing.socialMedia.shortVideo.platform'),
      usage: t('marketing.socialMedia.shortVideo.usage'),
      strategy: t('marketing.socialMedia.shortVideo.strategy'),
      icon: '📱',
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      platform: t('marketing.socialMedia.facebook.platform'),
      usage: t('marketing.socialMedia.facebook.usage'),
      strategy: t('marketing.socialMedia.facebook.strategy'),
      icon: '👥',
      color: 'from-primary-400 to-primary-600'
    },
    {
      platform: t('marketing.socialMedia.professional.platform'),
      usage: t('marketing.socialMedia.professional.usage'),
      strategy: t('marketing.socialMedia.professional.strategy'),
      icon: '🎥',
      color: 'from-warning-400 to-warning-600'
    }
  ]

  const brandStrategy = [
    {
      dimension: t('marketing.brandStrategy.localization.dimension'),
      current: t('marketing.brandStrategy.localization.current'),
      solution: t('marketing.brandStrategy.localization.solution'),
      advantage: t('marketing.brandStrategy.localization.advantage')
    },
    {
      dimension: t('marketing.brandStrategy.supplyChainFinance.dimension'),
      current: t('marketing.brandStrategy.supplyChainFinance.current'),
      solution: t('marketing.brandStrategy.supplyChainFinance.solution'),
      advantage: t('marketing.brandStrategy.supplyChainFinance.advantage')
    },
    {
      dimension: t('marketing.brandStrategy.customerEducation.dimension'),
      current: t('marketing.brandStrategy.customerEducation.current'),
      solution: t('marketing.brandStrategy.customerEducation.solution'),
      advantage: t('marketing.brandStrategy.customerEducation.advantage')
    },
    {
      dimension: t('marketing.brandStrategy.pricing.dimension'),
      current: t('marketing.brandStrategy.pricing.current'),
      solution: t('marketing.brandStrategy.pricing.solution'),
      advantage: t('marketing.brandStrategy.pricing.advantage')
    }
  ]

  const customerLifecycle = [
    {
      stage: t('marketing.customerLifecycle.acquisition.stage'),
      description: t('marketing.customerLifecycle.acquisition.description'),
      metrics: t('marketing.customerLifecycle.acquisition.metrics', { returnObjects: true }),
      color: 'from-accent-400 to-accent-600'
    },
    {
      stage: t('marketing.customerLifecycle.activation.stage'),
      description: t('marketing.customerLifecycle.activation.description'),
      metrics: t('marketing.customerLifecycle.activation.metrics', { returnObjects: true }),
      color: 'from-success-400 to-success-600'
    },
    {
      stage: t('marketing.customerLifecycle.retention.stage'),
      description: t('marketing.customerLifecycle.retention.description'),
      metrics: t('marketing.customerLifecycle.retention.metrics', { returnObjects: true }),
      color: 'from-warning-400 to-warning-600'
    },
    {
      stage: t('marketing.customerLifecycle.growth.stage'),
      description: t('marketing.customerLifecycle.growth.description'),
      metrics: t('marketing.customerLifecycle.growth.metrics', { returnObjects: true }),
      color: 'from-secondary-400 to-secondary-600'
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
          {t('marketing.title')}
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          {t('marketing.subtitle')}
        </p>
      </motion.div>

      {/* Market Entry Strategy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('marketing.entryStrategy.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {entryStrategy.map((strategy, index) => {
            const Icon = strategy.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-dark-900/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 mb-4 bg-gradient-to-r ${strategy.color} rounded-lg flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-white">{strategy.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    strategy.priority === 'high' ? 'bg-danger-500/20 text-danger-300' :
                    strategy.priority === 'medium' ? 'bg-warning-500/20 text-warning-300' :
                    'bg-success-500/20 text-success-300'
                  }`}>
                    {strategy.priority === 'high' ? t('marketing.entryStrategy.priority.high') :
                     strategy.priority === 'medium' ? t('marketing.entryStrategy.priority.medium') : t('marketing.entryStrategy.priority.low')}
                  </span>
                </div>
                <p className="text-gray-300 text-sm">{strategy.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Channel Strategy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('marketing.channelStrategy.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {channels.map((channel, index) => {
            const Icon = channel.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="bg-dark-900/30 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <Icon className={`w-8 h-8 ${channel.color} mt-1`} />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">{channel.title}</h3>
                    <p className="text-gray-300 mb-4">{channel.description}</p>
                    <div className="space-y-2">
                      {channel.tactics.map((tactic, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-accent-400 rounded-full"></div>
                          <span className="text-sm text-gray-400">{tactic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Social Media Strategy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-gradient-to-r from-accent-500/10 to-secondary-500/10 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('marketing.socialMedia.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialMedia.map((platform, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-800/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{platform.icon}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">{platform.platform}</h3>
                  <p className="text-accent-400 text-sm mb-3">{platform.usage}</p>
                  <p className="text-gray-300 text-sm">{platform.strategy}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Brand Strategy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('marketing.brandStrategy.title')}</h2>
        <div className="space-y-6">
          {brandStrategy.map((strategy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6 + index * 0.1 }}
              className="bg-dark-900/30 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                <div>
                  <h3 className="text-lg font-semibold text-white">{strategy.dimension}</h3>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">{t('marketing.brandStrategy.labels.current')}</p>
                  <p className="text-gray-300 text-sm">{strategy.current}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">{t('marketing.brandStrategy.labels.solution')}</p>
                  <p className="text-accent-300 text-sm">{strategy.solution}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">{t('marketing.brandStrategy.labels.advantage')}</p>
                  <p className="text-success-300 text-sm">{strategy.advantage}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Customer Lifecycle Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('marketing.customerLifecycle.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {customerLifecycle.map((stage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2 + index * 0.1 }}
              className="text-center"
            >
              <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${stage.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-glow`}>
                {index + 1}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{stage.stage}</h3>
              <p className="text-gray-300 text-sm mb-4">{stage.description}</p>
              <div className="space-y-1">
                {stage.metrics.map((metric, idx) => (
                  <div key={idx} className="text-xs text-gray-400">{metric}</div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default MarketingStrategy

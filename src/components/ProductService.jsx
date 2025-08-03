import { motion } from 'framer-motion'
import {
  Smartphone,
  Cloud,
  Brain,
  Shield,
  Zap,
  BarChart3,
  CreditCard,
  Package,
  Users,
  TrendingUp,
  Globe,
  CheckCircle
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const ProductService = () => {
  const { t } = useTranslation()
  const coreFeatures = [
    {
      icon: Smartphone,
      title: t('product.coreFeatures.mobileFirst.title'),
      description: t('product.coreFeatures.mobileFirst.description'),
      color: 'from-accent-400 to-accent-600'
    },
    {
      icon: Cloud,
      title: t('product.coreFeatures.cloudDeployment.title'),
      description: t('product.coreFeatures.cloudDeployment.description'),
      color: 'from-primary-400 to-primary-600'
    },
    {
      icon: Brain,
      title: t('product.coreFeatures.aiAnalytics.title'),
      description: t('product.coreFeatures.aiAnalytics.description'),
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      icon: Shield,
      title: t('product.coreFeatures.dataSecurity.title'),
      description: t('product.coreFeatures.dataSecurity.description'),
      color: 'from-success-400 to-success-600'
    },
    {
      icon: CreditCard,
      title: t('product.coreFeatures.multiPayment.title'),
      description: t('product.coreFeatures.multiPayment.description'),
      color: 'from-warning-400 to-warning-600'
    },
    {
      icon: BarChart3,
      title: t('product.coreFeatures.realTimeReports.title'),
      description: t('product.coreFeatures.realTimeReports.description'),
      color: 'from-danger-400 to-danger-600'
    }
  ]

  const technicalAdvantages = [
    {
      title: t('product.technicalAdvantages.lightweight.title'),
      description: t('product.technicalAdvantages.lightweight.description'),
      icon: '⚡'
    },
    {
      title: t('product.technicalAdvantages.localization.title'),
      description: t('product.technicalAdvantages.localization.description'),
      icon: '🇲🇽'
    },
    {
      title: t('product.technicalAdvantages.integration.title'),
      description: t('product.technicalAdvantages.integration.description'),
      icon: '🔗'
    },
    {
      title: t('product.technicalAdvantages.aiDriven.title'),
      description: t('product.technicalAdvantages.aiDriven.description'),
      icon: '🤖'
    }
  ]

  const useCases = [
    {
      title: t('product.useCases.retailStore.title'),
      scenario: t('product.useCases.retailStore.scenario'),
      description: t('product.useCases.retailStore.description'),
      benefits: t('product.useCases.retailStore.benefits', { returnObjects: true }),
      icon: '🏪'
    },
    {
      title: t('product.useCases.wholesaler.title'),
      scenario: t('product.useCases.wholesaler.scenario'),
      description: t('product.useCases.wholesaler.description'),
      benefits: t('product.useCases.wholesaler.benefits', { returnObjects: true }),
      icon: '📦'
    },
    {
      title: t('product.useCases.supplier.title'),
      scenario: t('product.useCases.supplier.scenario'),
      description: t('product.useCases.supplier.description'),
      benefits: t('product.useCases.supplier.benefits', { returnObjects: true }),
      icon: '🚛'
    }
  ]

  const roadmap = [
    {
      phase: t('product.roadmap.year1.phase'),
      title: t('product.roadmap.year1.title'),
      goals: t('product.roadmap.year1.goals', { returnObjects: true }),
      status: 'planning'
    },
    {
      phase: t('product.roadmap.year2.phase'),
      title: t('product.roadmap.year2.title'),
      goals: t('product.roadmap.year2.goals', { returnObjects: true }),
      status: 'future'
    },
    {
      phase: t('product.roadmap.year3.phase'),
      title: t('product.roadmap.year3.title'),
      goals: t('product.roadmap.year3.goals', { returnObjects: true }),
      status: 'future'
    },
    {
      phase: t('product.roadmap.year4.phase'),
      title: t('product.roadmap.year4.title'),
      goals: t('product.roadmap.year4.goals', { returnObjects: true }),
      status: 'future'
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
          {t('product.title')}
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          {t('product.subtitle')}
        </p>
      </motion.div>

      {/* Core Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('product.coreFeatures.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-dark-900/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 mb-4 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Technical Advantages */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-accent-500/10 to-secondary-500/10 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('product.technicalAdvantages.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technicalAdvantages.map((advantage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="text-center"
            >
              <div className="text-4xl mb-4">{advantage.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{advantage.title}</h3>
              <p className="text-gray-300 text-sm">{advantage.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Use Cases */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('product.useCases.title')}</h2>
        <div className="space-y-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 + index * 0.2 }}
              className="bg-dark-900/30 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{useCase.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{useCase.title}</h3>
                  <p className="text-accent-400 font-medium mb-3">{useCase.scenario}</p>
                  <p className="text-gray-300 mb-4">{useCase.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {useCase.benefits.map((benefit, idx) => (
                      <span
                        key={idx}
                        className="bg-accent-500/20 text-accent-300 px-3 py-1 rounded-full text-sm border border-accent-500/30"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Development Roadmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('product.roadmap.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roadmap.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 + index * 0.1 }}
              className="relative"
            >
              <div className="bg-dark-900/50 border border-accent-500/20 rounded-xl p-6 hover:border-accent-500/40 transition-all duration-300">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-white mb-2">{phase.phase}</h3>
                  <p className="text-accent-400 font-medium">{phase.title}</p>
                </div>
                <ul className="space-y-2">
                  {phase.goals.map((goal, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-success-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {index < roadmap.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-accent-500/30"></div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default ProductService

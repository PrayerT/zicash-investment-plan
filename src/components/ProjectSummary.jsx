import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  DollarSign,
  TrendingUp,
  Users,
  Target,
  Globe,
  Zap,
  Shield,
  Award,
  BarChart3,
  Percent
} from 'lucide-react'
import PageHeader from './PageHeader'

const ProjectSummary = ({ currentPage, totalPages, onPrevious, onNext, isFirst, isLast }) => {
  const { t } = useTranslation()

  const keyMetrics = [
    {
      icon: DollarSign,
      title: t('summary.keyMetrics.funding.title'),
      value: t('summary.keyMetrics.funding.value'),
      subtitle: t('summary.keyMetrics.funding.subtitle'),
      color: 'from-success-400 to-success-600'
    },
    {
      icon: TrendingUp,
      title: t('summary.keyMetrics.marketSize.title'),
      value: t('summary.keyMetrics.marketSize.value'),
      subtitle: t('summary.keyMetrics.marketSize.subtitle'),
      color: 'from-accent-400 to-accent-600'
    },
    {
      icon: Users,
      title: t('summary.keyMetrics.targetCustomers.title'),
      value: t('summary.keyMetrics.targetCustomers.value'),
      subtitle: t('summary.keyMetrics.targetCustomers.subtitle'),
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      icon: Target,
      title: t('summary.keyMetrics.expectedReturns.title'),
      value: t('summary.keyMetrics.expectedReturns.value'),
      subtitle: t('summary.keyMetrics.expectedReturns.subtitle'),
      color: 'from-warning-400 to-warning-600'
    },
    {
      icon: BarChart3,
      title: t('summary.keyMetrics.growthRate.title'),
      value: t('summary.keyMetrics.growthRate.value'),
      subtitle: t('summary.keyMetrics.growthRate.subtitle'),
      color: 'from-primary-400 to-primary-600'
    },
    {
      icon: Percent,
      title: t('summary.keyMetrics.marketShare.title'),
      value: t('summary.keyMetrics.marketShare.value'),
      subtitle: t('summary.keyMetrics.marketShare.subtitle'),
      color: 'from-danger-400 to-danger-600'
    }
  ]

  const valuePropositions = [
    {
      icon: Zap,
      title: t('summary.competitiveAdvantage.advantages.0'),
      description: '对比同类产品价格优惠至少30%',
      color: 'text-warning-400',
      bgColor: 'from-warning-500/20 to-warning-600/20'
    },
    {
      icon: Globe,
      title: t('summary.competitiveAdvantage.advantages.1'),
      description: '无硬件直接部署，文盲店员3-5分钟可上手',
      color: 'text-accent-400',
      bgColor: 'from-accent-500/20 to-accent-600/20'
    },
    {
      icon: Shield,
      title: '安全可靠',
      description: '信息在云端安全加密，分层披露',
      color: 'text-success-400',
      bgColor: 'from-success-500/20 to-success-600/20'
    },
    {
      icon: Award,
      title: 'AI驱动',
      description: 'AI市场分析，智能库存预警',
      color: 'text-secondary-400',
      bgColor: 'from-secondary-500/20 to-secondary-600/20'
    }
  ]

  const businessModels = [
    { name: '商家订阅', description: 'SaaS订阅费用', icon: '💳' },
    { name: 'AI增值服务', description: '智能分析服务', icon: '🤖' },
    { name: '供应链金融', description: '金融服务佣金', icon: '🏦' },
    { name: '商户聚合平台', description: '平台交易抽成', icon: '🛒' }
  ]

  return (
    <div className="space-y-12">
      {/* Page Header with Navigation */}
      <PageHeader
        title="项目摘要"
        subtitle="墨西哥轻量化智能收银SaaS项目 - 帮助墨西哥商家解决库存准确性不足、中小商户数字化程度低、管理效率有限等问题，为国内供应商和中小微商家提供决策支持。通过AI驱动的智能收银系统，实现商户数字化转型和供应链优化。"
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={onPrevious}
        onNext={onNext}
        isFirst={isFirst}
        isLast={isLast}
      />

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {keyMetrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-6 hover:border-accent-500/40 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${metric.color} flex items-center justify-center mb-4 shadow-glow group-hover:shadow-glow-lg transition-all duration-300`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {metric.value}
              </h3>
              <p className="text-gray-300 font-medium mb-1">{metric.title}</p>
              <p className="text-sm text-gray-400">{metric.subtitle}</p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Value Propositions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">核心价值主张</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {valuePropositions.map((prop, index) => {
            const Icon = prop.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className={`bg-gradient-to-r ${prop.bgColor} border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300 group`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 ${prop.color} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{prop.title}</h3>
                    <p className="text-gray-300">{prop.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Business Model Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-gradient-to-r from-accent-500/20 to-secondary-500/20 backdrop-blur-sm border border-accent-500/30 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">盈利模式</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {businessModels.map((model, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-6 text-center hover:border-accent-500/40 transition-all duration-300 group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {model.icon}
              </div>
              <h3 className="font-semibold text-white mb-2">{model.name}</h3>
              <p className="text-sm text-gray-400">{model.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Market Opportunity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8 text-center"
      >
        <h2 className="text-2xl font-bold text-white mb-6">市场机会</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-accent-400">市场规模</h3>
            <p className="text-white">SaaS: $87.95亿</p>
            <p className="text-white">ERP: $5.11亿</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-success-400">增长率</h3>
            <p className="text-white">SaaS: 13.9%</p>
            <p className="text-white">ERP: 4.3%</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-warning-400">2030年预测</h3>
            <p className="text-white">SaaS: $199.9亿</p>
            <p className="text-white">ERP: $12.36亿</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ProjectSummary

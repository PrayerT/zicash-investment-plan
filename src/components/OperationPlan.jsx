import { motion } from 'framer-motion'
import {
  Calendar,
  Target,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3,
  CheckCircle,
  Clock,
  Zap,
  Building2,
  Globe,
  Award
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const OperationPlan = () => {
  const { t } = useTranslation()
  const yearlyPlans = [
    {
      year: t('operation.yearlyPlans.year1.year'),
      theme: t('operation.yearlyPlans.year1.theme'),
      color: 'from-accent-400 to-accent-600',
      goals: [
        {
          category: t('operation.yearlyPlans.year1.goals.productDevelopment.category'),
          target: t('operation.yearlyPlans.year1.goals.productDevelopment.target'),
          result: t('operation.yearlyPlans.year1.goals.productDevelopment.result'),
          icon: Zap
        },
        {
          category: t('operation.yearlyPlans.year1.goals.aiFeatures.category'),
          target: t('operation.yearlyPlans.year1.goals.aiFeatures.target'),
          result: t('operation.yearlyPlans.year1.goals.aiFeatures.result'),
          icon: BarChart3
        },
        {
          category: t('operation.yearlyPlans.year1.goals.customerAcquisition.category'),
          target: t('operation.yearlyPlans.year1.goals.customerAcquisition.target'),
          result: t('operation.yearlyPlans.year1.goals.customerAcquisition.result'),
          icon: Users
        }
      ]
    },
    {
      year: t('operation.yearlyPlans.year2.year'),
      theme: t('operation.yearlyPlans.year2.theme'),
      color: 'from-success-400 to-success-600',
      goals: [
        {
          category: t('operation.yearlyPlans.year2.goals.localization.category'),
          target: t('operation.yearlyPlans.year2.goals.localization.target'),
          result: t('operation.yearlyPlans.year2.goals.localization.result'),
          icon: CheckCircle
        },
        {
          category: t('operation.yearlyPlans.year2.goals.customerService.category'),
          target: t('operation.yearlyPlans.year2.goals.customerService.target'),
          result: t('operation.yearlyPlans.year2.goals.customerService.result'),
          icon: Users
        },
        {
          category: t('operation.yearlyPlans.year2.goals.userGrowth.category'),
          target: t('operation.yearlyPlans.year2.goals.userGrowth.target'),
          result: t('operation.yearlyPlans.year2.goals.userGrowth.result'),
          icon: TrendingUp
        }
      ]
    },
    {
      year: t('operation.yearlyPlans.year3.year'),
      theme: t('operation.yearlyPlans.year3.theme'),
      color: 'from-warning-400 to-warning-600',
      goals: [
        {
          category: t('operation.yearlyPlans.year3.goals.supplyChainFinance.category'),
          target: t('operation.yearlyPlans.year3.goals.supplyChainFinance.target'),
          result: t('operation.yearlyPlans.year3.goals.supplyChainFinance.result'),
          icon: DollarSign
        },
        {
          category: t('operation.yearlyPlans.year3.goals.b2b2cModel.category'),
          target: t('operation.yearlyPlans.year3.goals.b2b2cModel.target'),
          result: t('operation.yearlyPlans.year3.goals.b2b2cModel.result'),
          icon: Globe
        },
        {
          category: t('operation.yearlyPlans.year3.goals.communityOperation.category'),
          target: t('operation.yearlyPlans.year3.goals.communityOperation.target'),
          result: t('operation.yearlyPlans.year3.goals.communityOperation.result'),
          icon: Building2
        }
      ]
    },
    {
      year: t('operation.yearlyPlans.year4.year'),
      theme: t('operation.yearlyPlans.year4.theme'),
      color: 'from-secondary-400 to-secondary-600',
      goals: [
        {
          category: t('operation.yearlyPlans.year4.goals.businessSeparation.category'),
          target: t('operation.yearlyPlans.year4.goals.businessSeparation.target'),
          result: t('operation.yearlyPlans.year4.goals.businessSeparation.result'),
          icon: Target
        },
        {
          category: t('operation.yearlyPlans.year4.goals.marketShare.category'),
          target: t('operation.yearlyPlans.year4.goals.marketShare.target'),
          result: t('operation.yearlyPlans.year4.goals.marketShare.result'),
          icon: Award
        },
        {
          category: t('operation.yearlyPlans.year4.goals.customerRetention.category'),
          target: t('operation.yearlyPlans.year4.goals.customerRetention.target'),
          result: t('operation.yearlyPlans.year4.goals.customerRetention.result'),
          icon: CheckCircle
        }
      ]
    }
  ]

  const businessLines = [
    {
      name: t('operation.businessLines.saasSystem.name'),
      description: t('operation.businessLines.saasSystem.description'),
      timeline: t('operation.businessLines.saasSystem.timeline'),
      revenue: t('operation.businessLines.saasSystem.revenue'),
      status: 'active',
      color: 'from-accent-400 to-accent-600'
    },
    {
      name: t('operation.businessLines.aiServices.name'),
      description: t('operation.businessLines.aiServices.description'),
      timeline: t('operation.businessLines.aiServices.timeline'),
      revenue: t('operation.businessLines.aiServices.revenue'),
      status: 'development',
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      name: t('operation.businessLines.supplyChainFinance.name'),
      description: t('operation.businessLines.supplyChainFinance.description'),
      timeline: t('operation.businessLines.supplyChainFinance.timeline'),
      revenue: t('operation.businessLines.supplyChainFinance.revenue'),
      status: 'planning',
      color: 'from-warning-400 to-warning-600'
    },
    {
      name: t('operation.businessLines.merchantPlatform.name'),
      description: t('operation.businessLines.merchantPlatform.description'),
      timeline: t('operation.businessLines.merchantPlatform.timeline'),
      revenue: t('operation.businessLines.merchantPlatform.revenue'),
      status: 'planning',
      color: 'from-success-400 to-success-600'
    }
  ]

  const keyMetrics = [
    {
      metric: t('operation.keyMetrics.customerCount.metric'),
      year1: '100',
      year2: '1,000',
      year3: '5,000',
      year4: '20,000',
      unit: t('operation.keyMetrics.customerCount.unit'),
      icon: Users,
      color: 'text-accent-400'
    },
    {
      metric: t('operation.keyMetrics.monthlyRevenue.metric'),
      year1: '$6,400',
      year2: '$64,000',
      year3: '$320,000',
      year4: '$1,280,000',
      unit: '',
      icon: DollarSign,
      color: 'text-success-400'
    },
    {
      metric: t('operation.keyMetrics.marketShare.metric'),
      year1: '0.01%',
      year2: '0.1%',
      year3: '0.5%',
      year4: '5%',
      unit: '',
      icon: Target,
      color: 'text-warning-400'
    },
    {
      metric: t('operation.keyMetrics.teamSize.metric'),
      year1: '6人',
      year2: '15人',
      year3: '30人',
      year4: '50人',
      unit: '',
      icon: Building2,
      color: 'text-secondary-400'
    }
  ]

  const milestones = [
    { month: 3, title: t('operation.milestones.items.seedFunding'), status: 'target' },
    { month: 6, title: t('operation.milestones.items.mvpLaunch'), status: 'target' },
    { month: 9, title: t('operation.milestones.items.firstCustomers'), status: 'target' },
    { month: 12, title: t('operation.milestones.items.hundredCustomers'), status: 'target' },
    { month: 18, title: t('operation.milestones.items.seriesA'), status: 'future' },
    { month: 24, title: t('operation.milestones.items.breakEven'), status: 'future' },
    { month: 36, title: t('operation.milestones.items.supplyChainFinance'), status: 'future' },
    { month: 48, title: t('operation.milestones.items.exit'), status: 'future' }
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
          {t('operation.title')}
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          {t('operation.subtitle')}
        </p>
      </motion.div>

      {/* Yearly Plans */}
      <div className="space-y-8">
        {yearlyPlans.map((plan, yearIndex) => (
          <motion.div
            key={yearIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + yearIndex * 0.1 }}
            className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">{plan.year}</h2>
                <p className="text-lg text-gray-300">{plan.theme}</p>
              </div>
              <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-full flex items-center justify-center text-white font-bold text-xl shadow-glow`}>
                {yearIndex + 1}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plan.goals.map((goal, goalIndex) => {
                const Icon = goal.icon
                return (
                  <motion.div
                    key={goalIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + yearIndex * 0.1 + goalIndex * 0.05 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-dark-900/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
                  >
                    <div className="flex items-start space-x-3">
                      <Icon className="w-6 h-6 text-accent-400 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">{goal.category}</h3>
                        <p className="text-gray-300 text-sm mb-3">{goal.target}</p>
                        <div className="bg-success-500/20 border border-success-500/30 rounded-lg p-3">
                          <p className="text-success-300 text-sm font-medium">{t('operation.yearlyPlans.expectedResult')}</p>
                          <p className="text-success-200 text-sm">{goal.result}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Business Lines */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('operation.businessLines.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {businessLines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-900/30 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">{line.name}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  line.status === 'active' ? 'bg-success-500/20 text-success-300' :
                  line.status === 'development' ? 'bg-warning-500/20 text-warning-300' :
                  'bg-gray-500/20 text-gray-300'
                }`}>
                  {line.status === 'active' ? t('operation.businessLines.status.active') :
                   line.status === 'development' ? t('operation.businessLines.status.development') : t('operation.businessLines.status.planning')}
                </span>
              </div>
              <p className="text-gray-300 text-sm mb-3">{line.description}</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">{t('operation.businessLines.labels.timeline')}</span>
                  <span className="text-accent-300 text-sm">{line.timeline}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">{t('operation.businessLines.labels.revenue')}</span>
                  <span className="text-success-300 text-sm">{line.revenue}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Key Metrics Projection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="bg-gradient-to-r from-accent-500/10 to-secondary-500/10 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('operation.keyMetrics.title')}</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-accent-500/20">
                <th className="text-left text-white font-semibold py-3">{t('operation.keyMetrics.tableHeaders.metric')}</th>
                <th className="text-center text-white font-semibold py-3">{t('operation.keyMetrics.tableHeaders.year1')}</th>
                <th className="text-center text-white font-semibold py-3">{t('operation.keyMetrics.tableHeaders.year2')}</th>
                <th className="text-center text-white font-semibold py-3">{t('operation.keyMetrics.tableHeaders.year3')}</th>
                <th className="text-center text-white font-semibold py-3">{t('operation.keyMetrics.tableHeaders.year4')}</th>
              </tr>
            </thead>
            <tbody>
              {keyMetrics.map((metric, index) => {
                const Icon = metric.icon
                return (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4 + index * 0.1 }}
                    className="border-b border-accent-500/10 hover:bg-dark-800/30 transition-colors"
                  >
                    <td className="py-4">
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-5 h-5 ${metric.color}`} />
                        <span className="text-white font-medium">{metric.metric}</span>
                      </div>
                    </td>
                    <td className="text-center text-gray-300 py-4">{metric.year1}</td>
                    <td className="text-center text-gray-300 py-4">{metric.year2}</td>
                    <td className="text-center text-gray-300 py-4">{metric.year3}</td>
                    <td className="text-center text-gray-300 py-4">{metric.year4}</td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Milestones Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('operation.milestones.title')}</h2>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-accent-500/30"></div>
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.8 + index * 0.1 }}
                className="relative flex items-center space-x-4"
              >
                <div className={`w-4 h-4 rounded-full border-2 ${
                  milestone.status === 'target' ? 'bg-accent-500 border-accent-500' :
                  'bg-dark-800 border-gray-500'
                } relative z-10`}></div>
                <div className="flex-1 bg-dark-900/30 border border-accent-500/10 rounded-lg p-4 hover:border-accent-500/30 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-medium">{milestone.title}</h3>
                    <span className="text-accent-400 text-sm">{milestone.month}{t('operation.milestones.monthUnit')}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default OperationPlan

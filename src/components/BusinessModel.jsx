import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import {
  Check,
  X,
  Star,
  DollarSign,
  CreditCard,
  Brain,
  Building2,
  ShoppingCart,
  TrendingUp,
  Users,
  Zap,
  Target
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import PageHeader from './PageHeader'

const BusinessModel = ({ currentPage, totalPages, onPrevious, onNext, isFirst, isLast }) => {
  const { t } = useTranslation()
  // 定价对比数据
  const pricingData = [
    { product: t('business.pricingData.zicashBasic'), price: 0, features: 4 },
    { product: t('business.pricingData.zicashStarter'), price: 20, features: 6 },
    { product: t('business.pricingData.zicashAdvanced'), price: 40, features: 8 },
    { product: t('business.pricingData.zicashPremium'), price: 80, features: 10 },
    { product: t('business.pricingData.upsellerBasic'), price: 27.5, features: 5 },
    { product: t('business.pricingData.bindErpBasic'), price: 37, features: 5 },
    { product: t('business.pricingData.shopifyBasic'), price: 39, features: 6 },
  ]

  // 竞争对手对比
  const competitors = [
    {
      name: 'Zicash',
      pricing: t('business.competitorAnalysis.zicash.pricing'),
      features: t('business.competitorAnalysis.zicash.features', { returnObjects: true }),
      advantages: t('business.competitorAnalysis.zicash.advantages', { returnObjects: true }),
      model: t('business.competitorAnalysis.zicash.model'),
      highlight: true
    },
    {
      name: 'UpSeller',
      pricing: t('business.competitorAnalysis.upseller.pricing'),
      features: t('business.competitorAnalysis.upseller.features', { returnObjects: true }),
      advantages: t('business.competitorAnalysis.upseller.advantages', { returnObjects: true }),
      model: t('business.competitorAnalysis.upseller.model')
    },
    {
      name: 'Bind ERP',
      pricing: t('business.competitorAnalysis.bindErp.pricing'),
      features: t('business.competitorAnalysis.bindErp.features', { returnObjects: true }),
      advantages: t('business.competitorAnalysis.bindErp.advantages', { returnObjects: true }),
      model: t('business.competitorAnalysis.bindErp.model')
    },
    {
      name: 'Shopify POS',
      pricing: t('business.competitorAnalysis.shopifyPos.pricing'),
      features: t('business.competitorAnalysis.shopifyPos.features', { returnObjects: true }),
      advantages: t('business.competitorAnalysis.shopifyPos.advantages', { returnObjects: true }),
      model: t('business.competitorAnalysis.shopifyPos.model')
    }
  ]

  // 盈利模式数据
  const revenueStreams = [
    {
      title: t('business.revenueStreams.merchantSubscription.title'),
      description: t('business.revenueStreams.merchantSubscription.description'),
      percentage: 60,
      color: '#00D4FF',
      icon: CreditCard,
      details: t('business.revenueStreams.merchantSubscription.details', { returnObjects: true }),
      timeline: t('business.revenueStreams.merchantSubscription.timeline')
    },
    {
      title: t('business.revenueStreams.aiServices.title'),
      description: t('business.revenueStreams.aiServices.description'),
      percentage: 20,
      color: '#8B5CF6',
      icon: Brain,
      details: t('business.revenueStreams.aiServices.details', { returnObjects: true }),
      timeline: t('business.revenueStreams.aiServices.timeline')
    },
    {
      title: t('business.revenueStreams.supplyChainFinance.title'),
      description: t('business.revenueStreams.supplyChainFinance.description'),
      percentage: 15,
      color: '#10B981',
      icon: Building2,
      details: t('business.revenueStreams.supplyChainFinance.details', { returnObjects: true }),
      timeline: t('business.revenueStreams.supplyChainFinance.timeline')
    },
    {
      title: t('business.revenueStreams.merchantPlatform.title'),
      description: t('business.revenueStreams.merchantPlatform.description'),
      percentage: 5,
      color: '#F59E0B',
      icon: ShoppingCart,
      details: t('business.revenueStreams.merchantPlatform.details', { returnObjects: true }),
      timeline: t('business.revenueStreams.merchantPlatform.timeline')
    }
  ]

  const businessMetrics = [
    {
      metric: t('business.businessMetrics.arpu.metric'),
      value: '$45',
      description: t('business.businessMetrics.arpu.description'),
      icon: DollarSign,
      color: 'text-success-400'
    },
    {
      metric: t('business.businessMetrics.cac.metric'),
      value: '$120',
      description: t('business.businessMetrics.cac.description'),
      icon: Users,
      color: 'text-warning-400'
    },
    {
      metric: t('business.businessMetrics.ltv.metric'),
      value: '$1,620',
      description: t('business.businessMetrics.ltv.description'),
      icon: TrendingUp,
      color: 'text-accent-400'
    },
    {
      metric: t('business.businessMetrics.grossMargin.metric'),
      value: '85%',
      description: t('business.businessMetrics.grossMargin.description'),
      icon: Target,
      color: 'text-secondary-400'
    }
  ]

  return (
    <div className="space-y-12 pb-16">
      {/* Page Header with Navigation */}
      <PageHeader
        title={t('business.title')}
        subtitle={t('business.subtitle')}
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={onPrevious}
        onNext={onNext}
        isFirst={isFirst}
        isLast={isLast}
      />

      {/* Revenue Streams */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h3 className="text-2xl font-bold text-white mb-8 text-center">{t('business.revenueStreams.title')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {revenueStreams.map((stream, index) => {
            const Icon = stream.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-dark-900/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300 group"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300"
                    style={{ backgroundColor: stream.color }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-1">{stream.title}</h4>
                    <p className="text-3xl font-bold text-white mb-2">{stream.percentage}%</p>
                    <p className="text-gray-300 text-sm mb-3">{stream.description}</p>
                    <p className="text-accent-400 text-xs">{stream.timeline}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="text-sm font-semibold text-gray-400 mb-2">{t('business.revenueStreams.detailsLabel')}</h5>
                  {stream.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-accent-400 rounded-full"></div>
                      <span className="text-gray-300 text-sm">{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Business Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-accent-500/10 to-secondary-500/10 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h3 className="text-2xl font-bold text-white mb-8 text-center">{t('business.businessMetrics.title')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {businessMetrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <Icon className={`w-12 h-12 mx-auto mb-4 ${metric.color}`} />
                <h4 className="text-xl font-bold text-white mb-2">{metric.value}</h4>
                <p className="text-white font-medium mb-1">{metric.metric}</p>
                <p className="text-gray-400 text-sm">{metric.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Pricing Comparison Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h3 className="text-2xl font-bold text-white mb-8 text-center">{t('business.pricingComparison.title')}</h3>
        <div className="bg-dark-900/50 rounded-xl p-6">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={pricingData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="product"
                angle={-45}
                textAnchor="end"
                height={100}
                fontSize={12}
                stroke="#9CA3AF"
              />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                formatter={(value) => [`$${value}`, t('business.pricingComparison.monthlyFee')]}
                labelFormatter={(label) => `${t('business.pricingComparison.product')}: ${label}`}
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #00D4FF',
                  borderRadius: '8px',
                  color: '#FFFFFF'
                }}
              />
              <Bar dataKey="price" fill="#00D4FF" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Competitor Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h3 className="text-2xl font-bold text-white mb-8 text-center">{t('business.competitorAnalysis.title')}</h3>
        <div className="space-y-6">
          {competitors.map((competitor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 + index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className={`bg-dark-900/50 rounded-xl p-6 border transition-all duration-300 ${
                competitor.highlight
                  ? 'border-accent-500/50 bg-gradient-to-r from-accent-500/10 to-secondary-500/10'
                  : 'border-accent-500/10 hover:border-accent-500/30'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <h4 className="text-xl font-bold text-white">{competitor.name}</h4>
                    {competitor.highlight && <Star className="w-5 h-5 text-warning-400 fill-current" />}
                  </div>
                  <p className="text-sm text-gray-300 mb-2">{t('business.competitorAnalysis.pricing')}: {competitor.pricing}</p>
                  <p className="text-sm text-accent-400">{t('business.competitorAnalysis.model')}: {competitor.model}</p>
                </div>

                <div>
                  <h5 className="font-semibold text-white mb-3">{t('business.competitorAnalysis.coreFeatures')}</h5>
                  <ul className="space-y-2">
                    {competitor.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm text-gray-300">
                        <Check className="w-4 h-4 text-success-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-semibold text-white mb-3">{t('business.competitorAnalysis.advantages')}</h5>
                  <ul className="space-y-2">
                    {competitor.advantages.map((advantage, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm text-gray-300">
                        <Star className="w-4 h-4 text-warning-400" />
                        <span>{advantage}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-center">
                  {competitor.highlight ? (
                    <div className="bg-gradient-to-r from-accent-500 to-secondary-500 text-white px-6 py-3 rounded-lg font-semibold shadow-glow">
                      {t('business.competitorAnalysis.ourProduct')}
                    </div>
                  ) : (
                    <div className="bg-dark-800 border border-gray-500 text-gray-300 px-6 py-3 rounded-lg">
                      {t('business.competitorAnalysis.competitor')}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default BusinessModel

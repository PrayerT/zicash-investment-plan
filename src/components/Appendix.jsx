import { motion } from 'framer-motion'
import {
  FileText,
  BarChart3,
  ExternalLink,
  Download,
  Globe,
  BookOpen,
  Award,
  Building2,
  Users,
  TrendingUp,
  DollarSign,
  Shield
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const Appendix = () => {
  const { t } = useTranslation()
  const documents = [
    {
      category: t('appendix.documents.legal.category'),
      icon: Shield,
      color: 'from-success-400 to-success-600',
      items: [
        { name: t('appendix.documents.legal.businessLicense.name'), status: t('appendix.documents.legal.businessLicense.status'), description: t('appendix.documents.legal.businessLicense.description') },
        { name: t('appendix.documents.legal.intellectualProperty.name'), status: t('appendix.documents.legal.intellectualProperty.status'), description: t('appendix.documents.legal.intellectualProperty.description') },
        { name: t('appendix.documents.legal.compliance.name'), status: t('appendix.documents.legal.compliance.status'), description: t('appendix.documents.legal.compliance.description') }
      ]
    },
    {
      category: t('appendix.documents.financial.category'),
      icon: DollarSign,
      color: 'from-warning-400 to-warning-600',
      items: [
        { name: t('appendix.documents.financial.forecastModel.name'), status: t('appendix.documents.financial.forecastModel.status'), description: t('appendix.documents.financial.forecastModel.description') },
        { name: t('appendix.documents.financial.fundingPlan.name'), status: t('appendix.documents.financial.fundingPlan.status'), description: t('appendix.documents.financial.fundingPlan.description') },
        { name: t('appendix.documents.financial.returnAnalysis.name'), status: t('appendix.documents.financial.returnAnalysis.status'), description: t('appendix.documents.financial.returnAnalysis.description') }
      ]
    },
    {
      category: t('appendix.documents.market.category'),
      icon: TrendingUp,
      color: 'from-accent-400 to-accent-600',
      items: [
        { name: t('appendix.documents.market.marketReport.name'), status: t('appendix.documents.market.marketReport.status'), description: t('appendix.documents.market.marketReport.description') },
        { name: t('appendix.documents.market.competitorAnalysis.name'), status: t('appendix.documents.market.competitorAnalysis.status'), description: t('appendix.documents.market.competitorAnalysis.description') },
        { name: t('appendix.documents.market.customerResearch.name'), status: t('appendix.documents.market.customerResearch.status'), description: t('appendix.documents.market.customerResearch.description') }
      ]
    },
    {
      category: t('appendix.documents.technical.category'),
      icon: FileText,
      color: 'from-secondary-400 to-secondary-600',
      items: [
        { name: t('appendix.documents.technical.architecture.name'), status: t('appendix.documents.technical.architecture.status'), description: t('appendix.documents.technical.architecture.description') },
        { name: t('appendix.documents.technical.prototype.name'), status: t('appendix.documents.technical.prototype.status'), description: t('appendix.documents.technical.prototype.description') },
        { name: t('appendix.documents.technical.apiDocs.name'), status: t('appendix.documents.technical.apiDocs.status'), description: t('appendix.documents.technical.apiDocs.description') }
      ]
    }
  ]

  const references = [
    {
      title: t('appendix.references.digitalPayments.title'),
      source: t('appendix.references.digitalPayments.source'),
      url: 'https://iupana.com/opinion_post/why-dont-more-mexican-small-businesses-take-digital-payments/?lang=en',
      description: t('appendix.references.digitalPayments.description'),
      category: t('appendix.references.digitalPayments.category')
    },
    {
      title: t('appendix.references.posAdoption.title'),
      source: t('appendix.references.posAdoption.source'),
      url: 'https://poverty-action.org/assessing-adoption-point-sale-technology-corner-stores-mexico',
      description: t('appendix.references.posAdoption.description'),
      category: t('appendix.references.posAdoption.category')
    },
    {
      title: t('appendix.references.retailTheft.title'),
      source: t('appendix.references.retailTheft.source'),
      url: 'https://mexicobusiness.news/ecommerce/news/retail-theft-surges-mexico-costing-billions-annually',
      description: t('appendix.references.retailTheft.description'),
      category: t('appendix.references.retailTheft.category')
    },
    {
      title: t('appendix.references.supplyChainFinance.title'),
      source: t('appendix.references.supplyChainFinance.source'),
      url: 'https://mexicobusiness.news/finance/news/supply-chain-financing-programs-help-build-relationships-0',
      description: t('appendix.references.supplyChainFinance.description'),
      category: t('appendix.references.supplyChainFinance.category')
    },
    {
      title: t('appendix.references.convenienceStores.title'),
      source: t('appendix.references.convenienceStores.source'),
      url: 'https://mexicobusiness.news/ecommerce/news/mexican-convenience-stores-income-drops-70-five-years',
      description: t('appendix.references.convenienceStores.description'),
      category: t('appendix.references.convenienceStores.category')
    }
  ]

  const charts = [
    {
      title: t('appendix.charts.saasGrowth.title'),
      description: t('appendix.charts.saasGrowth.description'),
      type: t('appendix.charts.saasGrowth.type'),
      data: t('appendix.charts.saasGrowth.data'),
      icon: BarChart3
    },
    {
      title: t('appendix.charts.customerDistribution.title'),
      description: t('appendix.charts.customerDistribution.description'),
      type: t('appendix.charts.customerDistribution.type'),
      data: t('appendix.charts.customerDistribution.data'),
      icon: Users
    },
    {
      title: t('appendix.charts.pricingComparison.title'),
      description: t('appendix.charts.pricingComparison.description'),
      type: t('appendix.charts.pricingComparison.type'),
      data: t('appendix.charts.pricingComparison.data'),
      icon: DollarSign
    },
    {
      title: t('appendix.charts.financialForecast.title'),
      description: t('appendix.charts.financialForecast.description'),
      type: t('appendix.charts.financialForecast.type'),
      data: t('appendix.charts.financialForecast.data'),
      icon: TrendingUp
    }
  ]

  const partnerships = [
    {
      name: t('appendix.partnerships.chineseChamber.name'),
      type: t('appendix.partnerships.chineseChamber.type'),
      status: t('appendix.partnerships.chineseChamber.status'),
      description: t('appendix.partnerships.chineseChamber.description'),
      icon: '🤝'
    },
    {
      name: t('appendix.partnerships.taxAdvisor.name'),
      type: t('appendix.partnerships.taxAdvisor.type'),
      status: t('appendix.partnerships.taxAdvisor.status'),
      description: t('appendix.partnerships.taxAdvisor.description'),
      icon: '📋'
    },
    {
      name: t('appendix.partnerships.cloudProvider.name'),
      type: t('appendix.partnerships.cloudProvider.type'),
      status: t('appendix.partnerships.cloudProvider.status'),
      description: t('appendix.partnerships.cloudProvider.description'),
      icon: '☁️'
    },
    {
      name: t('appendix.partnerships.paymentProvider.name'),
      type: t('appendix.partnerships.paymentProvider.type'),
      status: t('appendix.partnerships.paymentProvider.status'),
      description: t('appendix.partnerships.paymentProvider.description'),
      icon: '💳'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case t('appendix.statusLabels.completed'): return 'bg-success-500/20 text-success-300'
      case t('appendix.statusLabels.inProgress'):
      case t('appendix.statusLabels.developing'):
      case t('appendix.statusLabels.negotiating'): return 'bg-warning-500/20 text-warning-300'
      case t('appendix.statusLabels.planning'):
      case t('appendix.statusLabels.pending'):
      case t('appendix.statusLabels.applying'):
      case t('appendix.statusLabels.evaluating'): return 'bg-gray-500/20 text-gray-300'
      case t('appendix.statusLabels.confirmed'): return 'bg-accent-500/20 text-accent-300'
      default: return 'bg-gray-500/20 text-gray-300'
    }
  }

  return (
    <div className="space-y-12 pb-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-white mb-4">
          {t('appendix.title')}
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          {t('appendix.subtitle')}
        </p>
      </motion.div>

      {/* Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {documents.map((docCategory, categoryIndex) => {
          const Icon = docCategory.icon
          return (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + categoryIndex * 0.1 }}
              className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-6"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className={`w-10 h-10 bg-gradient-to-r ${docCategory.color} rounded-lg flex items-center justify-center shadow-glow`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">{docCategory.category}</h2>
              </div>
              
              <div className="space-y-4">
                {docCategory.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + categoryIndex * 0.1 + itemIndex * 0.05 }}
                    className="bg-dark-900/50 border border-accent-500/10 rounded-lg p-4 hover:border-accent-500/30 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-white font-medium">{item.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Data Sources and References */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('appendix.dataSourcesTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {references.map((ref, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-900/30 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-white font-medium text-sm leading-tight flex-1">{ref.title}</h3>
                <ExternalLink className="w-4 h-4 text-accent-400 group-hover:text-accent-300 transition-colors flex-shrink-0 ml-2" />
              </div>
              <p className="text-accent-400 text-sm mb-2">{ref.source}</p>
              <p className="text-gray-400 text-xs mb-3">{ref.description}</p>
              <span className="bg-secondary-500/20 text-secondary-300 px-2 py-1 rounded-full text-xs">
                {ref.category}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Charts and Graphs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-gradient-to-r from-accent-500/10 to-secondary-500/10 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('appendix.chartsTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {charts.map((chart, index) => {
            const Icon = chart.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-dark-800/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <Icon className="w-8 h-8 text-accent-400 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">{chart.title}</h3>
                    <p className="text-gray-400 text-sm mb-3">{chart.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="bg-accent-500/20 text-accent-300 px-2 py-1 rounded-full text-xs">
                        {chart.type}
                      </span>
                      <span className="text-success-300 text-sm font-medium">{chart.data}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Partnerships and Collaborations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('appendix.partnershipsTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {partnerships.map((partnership, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6 + index * 0.1 }}
              className="bg-dark-900/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{partnership.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-semibold">{partnership.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(partnership.status)}`}>
                      {partnership.status}
                    </span>
                  </div>
                  <p className="text-accent-400 text-sm mb-3">{partnership.type}</p>
                  <p className="text-gray-300 text-sm">{partnership.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Contact Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8 text-center"
      >
        <h2 className="text-2xl font-bold text-white mb-6">{t('appendix.contactTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">{t('appendix.founders.tangzhiyuan.name')}</h3>
            <p className="text-accent-400 mb-2">{t('appendix.founders.tangzhiyuan.role')}</p>
            <p className="text-gray-400 text-sm">{t('appendix.founders.tangzhiyuan.title')}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">{t('appendix.founders.sunbowen.name')}</h3>
            <p className="text-accent-400 mb-2">{t('appendix.founders.sunbowen.role')}</p>
            <p className="text-gray-400 text-sm">{t('appendix.founders.sunbowen.title')}</p>
          </div>
        </div>
        <div className="mt-8 bg-dark-900/30 border border-accent-500/10 rounded-lg p-4">
          <p className="text-gray-300 text-sm">
            {t('appendix.contactNote')}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Appendix

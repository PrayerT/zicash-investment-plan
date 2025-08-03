import { motion } from 'framer-motion'
import {
  AlertTriangle,
  Shield,
  TrendingDown,
  Building2,
  DollarSign,
  Code,
  Globe,
  Users,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Target
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const RiskAnalysis = () => {
  const { t } = useTranslation()
  const risks = [
    {
      category: t('risk.riskCategories.marketRisk.category'),
      icon: TrendingDown,
      color: 'from-danger-400 to-danger-600',
      risks: [
        {
          risk: t('risk.riskCategories.marketRisk.risks.lowSaasPenetration.risk'),
          impact: 'high',
          probability: 'medium',
          mitigation: t('risk.riskCategories.marketRisk.risks.lowSaasPenetration.mitigation')
        },
        {
          risk: t('risk.riskCategories.marketRisk.risks.intenseCompetition.risk'),
          impact: 'high',
          probability: 'high',
          mitigation: t('risk.riskCategories.marketRisk.risks.intenseCompetition.mitigation')
        }
      ]
    },
    {
      category: t('risk.riskCategories.operationalRisk.category'),
      icon: Building2,
      color: 'from-warning-400 to-warning-600',
      risks: [
        {
          risk: t('risk.riskCategories.operationalRisk.risks.taxCompliance.risk'),
          impact: 'high',
          probability: 'medium',
          mitigation: t('risk.riskCategories.operationalRisk.risks.taxCompliance.mitigation')
        },
        {
          risk: t('risk.riskCategories.operationalRisk.risks.dataLocalization.risk'),
          impact: 'medium',
          probability: 'high',
          mitigation: t('risk.riskCategories.operationalRisk.risks.dataLocalization.mitigation')
        }
      ]
    },
    {
      category: t('risk.riskCategories.supplierFinancialRisk.category'),
      icon: DollarSign,
      color: 'from-warning-400 to-warning-600',
      risks: [
        {
          risk: t('risk.riskCategories.supplierFinancialRisk.risks.loanRejection.risk'),
          impact: 'high',
          probability: 'high',
          mitigation: t('risk.riskCategories.supplierFinancialRisk.risks.loanRejection.mitigation')
        },
        {
          risk: t('risk.riskCategories.supplierFinancialRisk.risks.paymentDelays.risk'),
          impact: 'medium',
          probability: 'medium',
          mitigation: t('risk.riskCategories.supplierFinancialRisk.risks.paymentDelays.mitigation')
        }
      ]
    },
    {
      category: t('risk.riskCategories.technicalRisk.category'),
      icon: Code,
      color: 'from-secondary-400 to-secondary-600',
      risks: [
        {
          risk: t('risk.riskCategories.technicalRisk.risks.fakeAI.risk'),
          impact: 'medium',
          probability: 'low',
          mitigation: t('risk.riskCategories.technicalRisk.risks.fakeAI.mitigation')
        },
        {
          risk: t('risk.riskCategories.technicalRisk.risks.dataPrivacy.risk'),
          impact: 'high',
          probability: 'medium',
          mitigation: t('risk.riskCategories.technicalRisk.risks.dataPrivacy.mitigation')
        }
      ]
    },
    {
      category: t('risk.riskCategories.channelMonopoly.category'),
      icon: Globe,
      color: 'from-accent-400 to-accent-600',
      risks: [
        {
          risk: t('risk.riskCategories.channelMonopoly.risks.hardwareBundling.risk'),
          impact: 'medium',
          probability: 'high',
          mitigation: t('risk.riskCategories.channelMonopoly.risks.hardwareBundling.mitigation')
        }
      ]
    }
  ]

  const exitStrategies = [
    {
      strategy: t('risk.exitStrategies.strategicAcquisition.strategy'),
      timeline: t('risk.exitStrategies.strategicAcquisition.timeline'),
      conditions: t('risk.exitStrategies.strategicAcquisition.conditions'),
      structure: t('risk.exitStrategies.strategicAcquisition.structure'),
      returns: t('risk.exitStrategies.strategicAcquisition.returns'),
      examples: t('risk.exitStrategies.strategicAcquisition.examples'),
      icon: '🤝',
      color: 'from-success-400 to-success-600'
    },
    {
      strategy: t('risk.exitStrategies.structuredExit.strategy'),
      timeline: t('risk.exitStrategies.structuredExit.timeline'),
      conditions: t('risk.exitStrategies.structuredExit.conditions'),
      structure: t('risk.exitStrategies.structuredExit.structure'),
      returns: t('risk.exitStrategies.structuredExit.returns'),
      examples: t('risk.exitStrategies.structuredExit.examples'),
      icon: '📊',
      color: 'from-warning-400 to-warning-600'
    },
    {
      strategy: t('risk.exitStrategies.ipo.strategy'),
      timeline: t('risk.exitStrategies.ipo.timeline'),
      conditions: t('risk.exitStrategies.ipo.conditions'),
      structure: t('risk.exitStrategies.ipo.structure'),
      returns: t('risk.exitStrategies.ipo.returns'),
      examples: t('risk.exitStrategies.ipo.examples'),
      icon: '🏛️',
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      strategy: t('risk.exitStrategies.secondaryMarket.strategy'),
      timeline: t('risk.exitStrategies.secondaryMarket.timeline'),
      conditions: t('risk.exitStrategies.secondaryMarket.conditions'),
      structure: t('risk.exitStrategies.secondaryMarket.structure'),
      returns: t('risk.exitStrategies.secondaryMarket.returns'),
      examples: t('risk.exitStrategies.secondaryMarket.examples'),
      icon: '🔄',
      color: 'from-accent-400 to-accent-600'
    }
  ]

  const investmentReturns = [
    {
      scenario: t('risk.investmentReturns.conservative.scenario'),
      arr4year: '$2.0M',
      multiple: '6×',
      valuation: '$12M',
      shareholderValue: '$2.4M',
      returnMultiple: '4.8×',
      irr: '~48%'
    },
    {
      scenario: t('risk.investmentReturns.neutral.scenario'),
      arr4year: '$3.0M',
      multiple: '6.5×',
      valuation: '$19.5M',
      shareholderValue: '$3.9M',
      returnMultiple: '7.8×',
      irr: '~73%'
    },
    {
      scenario: t('risk.investmentReturns.optimistic.scenario'),
      arr4year: '$5.0M',
      multiple: '7×',
      valuation: '$35M',
      shareholderValue: '$7.0M',
      returnMultiple: '14×',
      irr: '~93%'
    }
  ]

  const getRiskLevel = (impact, probability) => {
    if (impact === 'high' && probability === 'high') return { level: t('risk.riskLevels.high'), color: 'bg-danger-500/20 text-danger-300' }
    if (impact === 'high' || probability === 'high') return { level: t('risk.riskLevels.mediumHigh'), color: 'bg-warning-500/20 text-warning-300' }
    if (impact === 'medium' && probability === 'medium') return { level: t('risk.riskLevels.medium'), color: 'bg-warning-500/20 text-warning-300' }
    return { level: t('risk.riskLevels.low'), color: 'bg-success-500/20 text-success-300' }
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
          {t('risk.title')}
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          {t('risk.subtitle')}
        </p>
      </motion.div>

      {/* Risk Analysis */}
      <div className="space-y-8">
        {risks.map((riskCategory, categoryIndex) => {
          const Icon = riskCategory.icon
          return (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + categoryIndex * 0.1 }}
              className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-12 h-12 bg-gradient-to-r ${riskCategory.color} rounded-lg flex items-center justify-center shadow-glow`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">{riskCategory.category}</h2>
              </div>
              
              <div className="space-y-4">
                {riskCategory.risks.map((risk, riskIndex) => {
                  const riskLevel = getRiskLevel(risk.impact, risk.probability)
                  return (
                    <motion.div
                      key={riskIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + categoryIndex * 0.1 + riskIndex * 0.05 }}
                      className="bg-dark-900/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white flex-1">{risk.risk}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${riskLevel.color}`}>
                          {riskLevel.level}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-400 mb-1">{t('risk.impactLabel')}</p>
                          <p className={`text-sm font-medium ${
                            risk.impact === 'high' ? 'text-danger-300' :
                            risk.impact === 'medium' ? 'text-warning-300' : 'text-success-300'
                          }`}>
                            {risk.impact === 'high' ? t('risk.impactLevels.high') : risk.impact === 'medium' ? t('risk.impactLevels.medium') : t('risk.impactLevels.low')}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400 mb-1">{t('risk.probabilityLabel')}</p>
                          <p className={`text-sm font-medium ${
                            risk.probability === 'high' ? 'text-danger-300' :
                            risk.probability === 'medium' ? 'text-warning-300' : 'text-success-300'
                          }`}>
                            {risk.probability === 'high' ? t('risk.probabilityLevels.high') : risk.probability === 'medium' ? t('risk.probabilityLevels.medium') : t('risk.probabilityLevels.low')}
                          </p>
                        </div>
                      </div>
                      
                      <div className="bg-success-500/10 border border-success-500/20 rounded-lg p-4">
                        <div className="flex items-start space-x-2">
                          <Shield className="w-5 h-5 text-success-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-success-300 font-medium text-sm mb-1">{t('risk.mitigationLabel')}</p>
                            <p className="text-success-200 text-sm">{risk.mitigation}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Exit Strategies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('risk.exitStrategiesTitle')}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {exitStrategies.map((strategy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-900/30 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="text-3xl">{strategy.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{strategy.strategy}</h3>
                  <p className="text-accent-400 text-sm">{strategy.timeline}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <p className="text-gray-400 text-sm mb-1">{t('risk.triggerConditionsLabel')}</p>
                  <p className="text-gray-300 text-sm">{strategy.conditions}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">{t('risk.exitStructureLabel')}</p>
                  <p className="text-gray-300 text-sm">{strategy.structure}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">{t('risk.expectedReturnsLabel')}</p>
                  <p className="text-success-300 text-sm">{strategy.returns}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">{t('risk.caseReferenceLabel')}</p>
                  <p className="text-accent-300 text-sm">{strategy.examples}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Investment Returns Projection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="bg-gradient-to-r from-accent-500/10 to-secondary-500/10 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">{t('risk.investmentReturnsTitle')}</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-accent-500/20">
                <th className="text-left text-white font-semibold py-3">{t('risk.tableHeaders.scenario')}</th>
                <th className="text-center text-white font-semibold py-3">{t('risk.tableHeaders.arr4year')}</th>
                <th className="text-center text-white font-semibold py-3">{t('risk.tableHeaders.multiple')}</th>
                <th className="text-center text-white font-semibold py-3">{t('risk.tableHeaders.valuation')}</th>
                <th className="text-center text-white font-semibold py-3">{t('risk.tableHeaders.shareholderValue')}</th>
                <th className="text-center text-white font-semibold py-3">{t('risk.tableHeaders.returnMultiple')}</th>
                <th className="text-center text-white font-semibold py-3">{t('risk.tableHeaders.annualIRR')}</th>
              </tr>
            </thead>
            <tbody>
              {investmentReturns.map((scenario, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.6 + index * 0.1 }}
                  className="border-b border-accent-500/10 hover:bg-dark-800/30 transition-colors"
                >
                  <td className="py-4">
                    <span className={`font-medium ${
                      scenario.scenario === '保守' ? 'text-warning-300' :
                      scenario.scenario === '中性' ? 'text-accent-300' : 'text-success-300'
                    }`}>
                      {scenario.scenario}
                    </span>
                  </td>
                  <td className="text-center text-gray-300 py-4">{scenario.arr4year}</td>
                  <td className="text-center text-gray-300 py-4">{scenario.multiple}</td>
                  <td className="text-center text-gray-300 py-4">{scenario.valuation}</td>
                  <td className="text-center text-gray-300 py-4">{scenario.shareholderValue}</td>
                  <td className="text-center text-success-300 py-4 font-semibold">{scenario.returnMultiple}</td>
                  <td className="text-center text-success-300 py-4 font-semibold">{scenario.irr}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="mt-6 bg-dark-800/50 border border-success-500/20 rounded-lg p-4"
        >
          <div className="flex items-center space-x-2 mb-2">
            <Target className="w-5 h-5 text-success-400" />
            <p className="text-success-300 font-medium">{t('risk.basicAssumptionsLabel')}</p>
          </div>
          <p className="text-gray-300 text-sm">
            {t('risk.basicAssumptionsText')}
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default RiskAnalysis

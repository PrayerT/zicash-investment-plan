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

const RiskAnalysis = () => {
  const risks = [
    {
      category: '市场风险',
      icon: TrendingDown,
      color: 'from-danger-400 to-danger-600',
      risks: [
        {
          risk: 'SaaS在墨西哥中小企业渗透率较低',
          impact: 'high',
          probability: 'medium',
          mitigation: '锁定垂直赛道（收银/餐饮/小超市），形成从"免费支付+AI建议"到高级替代'
        },
        {
          risk: '同类竞争比较激烈',
          impact: 'high',
          probability: 'high',
          mitigation: '与已有本地ERP/硬件厂商形成销售合作（渠道+技术互补）'
        }
      ]
    },
    {
      category: '运营风险',
      icon: Building2,
      color: 'from-warning-400 to-warning-600',
      risks: [
        {
          risk: '墨西哥税局强制电子发票标准，年违规罚款超$20000',
          impact: 'high',
          probability: 'medium',
          mitigation: '预装税务模板，本地化数据架构，墨西哥本地税务顾问季度性更新审计模块'
        },
        {
          risk: '要求企业数据存储在墨西哥本地',
          impact: 'medium',
          probability: 'high',
          mitigation: '建立墨西哥本地数据中心，确保数据合规性'
        }
      ]
    },
    {
      category: '供应商与财务风险',
      icon: DollarSign,
      color: 'from-warning-400 to-warning-600',
      risks: [
        {
          risk: '供应商/商户贷款申请被拒率高达80%（缺乏资料/抵押）',
          impact: 'high',
          probability: 'high',
          mitigation: '平台结合SCF（供应链融资）和早期预警模型，利用e-invoicing数据建立供应商信用评分体系'
        },
        {
          risk: '回款拖延、诈骗风险常见，影响现金流',
          impact: 'medium',
          probability: 'medium',
          mitigation: '设定公允dispute window，引入数字化身份（RFC、电子发票匹配）'
        }
      ]
    },
    {
      category: '技术实施风险',
      icon: Code,
      color: 'from-secondary-400 to-secondary-600',
      risks: [
        {
          risk: '"假智能"算法推荐会误导用户、增加退货成本',
          impact: 'medium',
          probability: 'low',
          mitigation: '将推荐标签体系透明化、开放用户输入/主动更新，用户全程展示AI逻辑来源'
        },
        {
          risk: '涉及客户重要数据，墨西哥《联邦个人数据保护法》合规要求严格',
          impact: 'high',
          probability: 'medium',
          mitigation: '提前备案数据隐私政策，开发符合当地法律的Consent Protocol'
        }
      ]
    },
    {
      category: '跨国玩家渠道垄断',
      icon: Globe,
      color: 'from-accent-400 to-accent-600',
      risks: [
        {
          risk: '商米占POS市场25%份额，强制硬件捆绑',
          impact: 'medium',
          probability: 'high',
          mitigation: '主打零硬件成本，推出免费基础版：巨头设备兼容包，收割巨头硬件用户'
        }
      ]
    }
  ]

  const exitStrategies = [
    {
      strategy: '战略收购/并购(M&A)',
      timeline: '3-5年',
      conditions: '达成协同规模；达到月ARR门槛；与行业巨头建立商务联动',
      structure: '由并购方以现金或股权收购全部/大部分股权',
      returns: '倍数退出（常见SaaS EV/ARR = 5-7×）',
      examples: 'Paystand收购Yaydoo，Visa收购巴西支付SaaS Pismo',
      icon: '🤝',
      color: 'from-success-400 to-success-600'
    },
    {
      strategy: '结构化退出',
      timeline: '4-5年',
      conditions: 'ARR稳定达到平台级；融资契约中定义赎回里程碑',
      structure: '投资人有权按商定比例赎回股权，基于ARR回购、溢价折现等机制',
      returns: '平均3×回报周期为4.4年，年化IRR ≈ 40-60%',
      examples: '"Flexible VC"模式广泛用于SaaS企业',
      icon: '📊',
      color: 'from-warning-400 to-warning-600'
    },
    {
      strategy: 'IPO/上市',
      timeline: '5-7年',
      conditions: 'ARR > $200M；营收多国覆盖；准备披露财务&法规',
      structure: '通过美国OTC或墨西哥MBC/IPC板块公开发行股票',
      returns: '公募估值为ARR × 5-10×；可为早期投资者逐步释放股份',
      examples: 'Rappi曾传筹划拉丁美洲上市计划',
      icon: '🏛️',
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      strategy: '二级股权市场/管理层回购',
      timeline: '3-4年',
      conditions: '公司未公开上市但商业价值提升；创始或高层有资金结构能力',
      structure: '投资人可将股份出售给内部团队或二级机构',
      returns: '提供部分流动性；估值按内部谈判机制定',
      examples: '部分本地VC在拉美早期阶段回购原始投资人股份',
      icon: '🔄',
      color: 'from-accent-400 to-accent-600'
    }
  ]

  const investmentReturns = [
    {
      scenario: '保守',
      arr4year: '$2.0M',
      multiple: '6×',
      valuation: '$12M',
      shareholderValue: '$2.4M',
      returnMultiple: '4.8×',
      irr: '~48%'
    },
    {
      scenario: '中性',
      arr4year: '$3.0M',
      multiple: '6.5×',
      valuation: '$19.5M',
      shareholderValue: '$3.9M',
      returnMultiple: '7.8×',
      irr: '~73%'
    },
    {
      scenario: '乐观',
      arr4year: '$5.0M',
      multiple: '7×',
      valuation: '$35M',
      shareholderValue: '$7.0M',
      returnMultiple: '14×',
      irr: '~93%'
    }
  ]

  const getRiskLevel = (impact, probability) => {
    if (impact === 'high' && probability === 'high') return { level: '高风险', color: 'bg-danger-500/20 text-danger-300' }
    if (impact === 'high' || probability === 'high') return { level: '中高风险', color: 'bg-warning-500/20 text-warning-300' }
    if (impact === 'medium' && probability === 'medium') return { level: '中风险', color: 'bg-warning-500/20 text-warning-300' }
    return { level: '低风险', color: 'bg-success-500/20 text-success-300' }
  }

  return (
    <div className="space-y-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-white mb-4">
          风险分析及退出机制
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          全面识别项目风险，制定相应缓解措施，并规划多元化的投资退出策略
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
                          <p className="text-sm text-gray-400 mb-1">影响程度</p>
                          <p className={`text-sm font-medium ${
                            risk.impact === 'high' ? 'text-danger-300' :
                            risk.impact === 'medium' ? 'text-warning-300' : 'text-success-300'
                          }`}>
                            {risk.impact === 'high' ? '高' : risk.impact === 'medium' ? '中' : '低'}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400 mb-1">发生概率</p>
                          <p className={`text-sm font-medium ${
                            risk.probability === 'high' ? 'text-danger-300' :
                            risk.probability === 'medium' ? 'text-warning-300' : 'text-success-300'
                          }`}>
                            {risk.probability === 'high' ? '高' : risk.probability === 'medium' ? '中' : '低'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="bg-success-500/10 border border-success-500/20 rounded-lg p-4">
                        <div className="flex items-start space-x-2">
                          <Shield className="w-5 h-5 text-success-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-success-300 font-medium text-sm mb-1">缓解措施：</p>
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
        <h2 className="text-2xl font-bold text-white mb-8 text-center">退出策略</h2>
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
                  <p className="text-gray-400 text-sm mb-1">触发条件：</p>
                  <p className="text-gray-300 text-sm">{strategy.conditions}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">退出结构：</p>
                  <p className="text-gray-300 text-sm">{strategy.structure}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">期望回报：</p>
                  <p className="text-success-300 text-sm">{strategy.returns}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">案例参考：</p>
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
        <h2 className="text-2xl font-bold text-white mb-8 text-center">投资回报测算</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-accent-500/20">
                <th className="text-left text-white font-semibold py-3">预测情况</th>
                <th className="text-center text-white font-semibold py-3">4年后ARR</th>
                <th className="text-center text-white font-semibold py-3">估值倍数</th>
                <th className="text-center text-white font-semibold py-3">企业估值</th>
                <th className="text-center text-white font-semibold py-3">20%股权价值</th>
                <th className="text-center text-white font-semibold py-3">投资回报倍数</th>
                <th className="text-center text-white font-semibold py-3">年化IRR</th>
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
            <p className="text-success-300 font-medium">基础假设：</p>
          </div>
          <p className="text-gray-300 text-sm">
            种子轮估值：$2.5M，投资$0.5M，持股20%。基于SaaS行业标准估值倍数和墨西哥市场增长预期。
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default RiskAnalysis

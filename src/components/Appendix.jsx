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

const Appendix = () => {
  const documents = [
    {
      category: '法律文件',
      icon: Shield,
      color: 'from-success-400 to-success-600',
      items: [
        { name: '营业执照', status: '待成立', description: '公司主体成立后提供' },
        { name: '知识产权证明', status: '申请中', description: '商标和专利申请材料' },
        { name: '合规证书', status: '规划中', description: '墨西哥本地合规认证' }
      ]
    },
    {
      category: '财务文件',
      icon: DollarSign,
      color: 'from-warning-400 to-warning-600',
      items: [
        { name: '财务预测模型', status: '已完成', description: '详细的4年财务预测表格' },
        { name: '资金使用计划', status: '已完成', description: '50万美元资金分配明细' },
        { name: '投资回报分析', status: '已完成', description: '多情景下的回报测算' }
      ]
    },
    {
      category: '市场研究',
      icon: TrendingUp,
      color: 'from-accent-400 to-accent-600',
      items: [
        { name: '墨西哥SaaS市场报告', status: '已完成', description: '基于Statista等权威数据源' },
        { name: '竞争对手分析', status: '已完成', description: '主要竞争对手详细对比' },
        { name: '客户调研报告', status: '进行中', description: '目标客户需求和痛点调研' }
      ]
    },
    {
      category: '技术文档',
      icon: FileText,
      color: 'from-secondary-400 to-secondary-600',
      items: [
        { name: '技术架构图', status: '已完成', description: '系统整体架构设计' },
        { name: '产品原型', status: '开发中', description: 'MVP版本产品演示' },
        { name: 'API文档', status: '规划中', description: '第三方集成接口文档' }
      ]
    }
  ]

  const references = [
    {
      title: 'Why don\'t more Mexican small businesses take digital payments?',
      source: 'IUPana',
      url: 'https://iupana.com/opinion_post/why-dont-more-mexican-small-businesses-take-digital-payments/?lang=en',
      description: '墨西哥小企业数字支付采用情况分析',
      category: '市场研究'
    },
    {
      title: 'Assessing adoption of point-of-sale technology in corner stores in Mexico',
      source: 'Poverty Action',
      url: 'https://poverty-action.org/assessing-adoption-point-sale-technology-corner-stores-mexico',
      description: 'POS技术在墨西哥便利店的采用评估',
      category: '技术应用'
    },
    {
      title: 'Retail theft surges in Mexico, costing billions annually',
      source: 'Mexico Business News',
      url: 'https://mexicobusiness.news/ecommerce/news/retail-theft-surges-mexico-costing-billions-annually',
      description: '墨西哥零售盗窃问题及成本分析',
      category: '行业痛点'
    },
    {
      title: 'Supply chain financing programs help build relationships',
      source: 'Mexico Business News',
      url: 'https://mexicobusiness.news/finance/news/supply-chain-financing-programs-help-build-relationships-0',
      description: '供应链金融项目在墨西哥的应用',
      category: '金融服务'
    },
    {
      title: 'Mexican convenience stores income drops 70% in five years',
      source: 'Mexico Business News',
      url: 'https://mexicobusiness.news/ecommerce/news/mexican-convenience-stores-income-drops-70-five-years',
      description: '墨西哥便利店收入下降趋势分析',
      category: '市场环境'
    }
  ]

  const charts = [
    {
      title: '墨西哥SaaS市场规模增长',
      description: '2023-2030年市场规模预测',
      type: '趋势图',
      data: '87.95亿美元 → 199.9亿美元',
      icon: BarChart3
    },
    {
      title: '目标客户分布',
      description: '按行业和规模分类的客户画像',
      type: '饼图',
      data: '零售40-120万家，餐饮10万家',
      icon: Users
    },
    {
      title: '竞争对手定价对比',
      description: '主要竞争产品价格比较',
      type: '柱状图',
      data: '我们比竞品便宜30%+',
      icon: DollarSign
    },
    {
      title: '财务预测模型',
      description: '4年收入、成本、利润预测',
      type: '组合图',
      data: '第4年预计ARR达₦5M',
      icon: TrendingUp
    }
  ]

  const partnerships = [
    {
      name: '墨西哥华人商会',
      type: '战略合作',
      status: '洽谈中',
      description: '通过商会网络推广产品，建立信任基础',
      icon: '🤝'
    },
    {
      name: '本地税务顾问',
      type: '专业服务',
      status: '已确定',
      description: '确保产品符合墨西哥税务法规要求',
      icon: '📋'
    },
    {
      name: '云服务提供商',
      type: '技术合作',
      status: '评估中',
      description: '墨西哥本地数据中心和云服务',
      icon: '☁️'
    },
    {
      name: '支付服务商',
      type: '业务合作',
      status: '规划中',
      description: '集成本地主流支付方式',
      icon: '💳'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case '已完成': return 'bg-success-500/20 text-success-300'
      case '进行中': case '开发中': case '洽谈中': return 'bg-warning-500/20 text-warning-300'
      case '规划中': case '待成立': case '申请中': case '评估中': return 'bg-gray-500/20 text-gray-300'
      case '已确定': return 'bg-accent-500/20 text-accent-300'
      default: return 'bg-gray-500/20 text-gray-300'
    }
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
          附录
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          支持材料、数据来源、合作伙伴信息及相关文档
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
        <h2 className="text-2xl font-bold text-white mb-8 text-center">数据来源与参考资料</h2>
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
        <h2 className="text-2xl font-bold text-white mb-8 text-center">图表与数据可视化</h2>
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
        <h2 className="text-2xl font-bold text-white mb-8 text-center">合作伙伴与意向书</h2>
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
        <h2 className="text-2xl font-bold text-white mb-6">联系方式</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">汤致远</h3>
            <p className="text-accent-400 mb-2">创始人兼CEO</p>
            <p className="text-gray-400 text-sm">技术战略与跨境架构专家</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">孙博文</h3>
            <p className="text-accent-400 mb-2">联合创始人兼产品经理</p>
            <p className="text-gray-400 text-sm">商业化产品与规模化增长专家</p>
          </div>
        </div>
        <div className="mt-8 bg-dark-900/30 border border-accent-500/10 rounded-lg p-4">
          <p className="text-gray-300 text-sm">
            如需获取完整的财务模型、技术文档或安排产品演示，请联系我们的团队
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Appendix

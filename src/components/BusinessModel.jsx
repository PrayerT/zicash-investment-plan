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
import PageHeader from './PageHeader'

const BusinessModel = ({ currentPage, totalPages, onPrevious, onNext, isFirst, isLast }) => {
  // 定价对比数据
  const pricingData = [
    { product: 'Zicash入门版', price: 0, features: 4 },
    { product: 'Zicash初级版', price: 20, features: 6 },
    { product: 'Zicash进阶版', price: 40, features: 8 },
    { product: 'Zicash高级版', price: 80, features: 10 },
    { product: 'UpSeller入门版', price: 27.5, features: 5 },
    { product: 'Bind ERP入门版', price: 37, features: 5 },
    { product: 'Shopify基础版', price: 39, features: 6 },
  ]

  // 竞争对手对比
  const competitors = [
    {
      name: 'Zicash',
      pricing: '免费 - $80/月',
      features: ['销售收银', '库存管理', '营业报表', 'AI预警', '本地化支持'],
      advantages: ['价格优势30%', '轻资产SaaS', '本地化深度', 'AI驱动'],
      model: '轻资产SaaS模式',
      highlight: true
    },
    {
      name: 'UpSeller',
      pricing: '$27.5 - $2746/年',
      features: ['订单管理', '库存同步', '物流对接', '财务结算'],
      advantages: ['免费增值模式', '拉美专业'],
      model: 'Freemium模式'
    },
    {
      name: 'Bind ERP',
      pricing: '$37 - $90/月',
      features: ['销售管理', '采购管理', '财务会计', '多币种'],
      advantages: ['本土化', 'SAT认证'],
      model: 'SaaS订阅收费'
    },
    {
      name: 'Shopify POS',
      pricing: '$39 - $2300/月',
      features: ['销售收银', '库存管理', '支付集成', '客户管理'],
      advantages: ['全球品牌', '生态完整'],
      model: '订阅+佣金+硬件'
    }
  ]

  // 盈利模式数据
  const revenueStreams = [
    {
      title: '商家订阅',
      description: '按月/年收取SaaS订阅费用',
      percentage: 60,
      color: '#00D4FF',
      icon: CreditCard,
      details: ['基础版：免费', '初级版：$20/月', '进阶版：$40/月', '高级版：$80/月'],
      timeline: '第1年开始'
    },
    {
      title: 'AI增值服务',
      description: '高级AI分析和预测服务',
      percentage: 20,
      color: '#8B5CF6',
      icon: Brain,
      details: ['智能库存预警', '销售预测分析', '客户行为分析', '个性化推荐'],
      timeline: '第2年推出'
    },
    {
      title: '供应链金融',
      description: '金融服务佣金和利差',
      percentage: 15,
      color: '#10B981',
      icon: Building2,
      details: ['供应商融资服务', '商户信贷产品', '保理业务', '风险评估'],
      timeline: '第3年启动'
    },
    {
      title: '商户聚合平台',
      description: '平台交易佣金',
      percentage: 5,
      color: '#F59E0B',
      icon: ShoppingCart,
      details: ['B2B采购平台', '团购服务', '物流配送', '营销推广'],
      timeline: '第3-4年'
    }
  ]

  const businessMetrics = [
    {
      metric: '客单价',
      value: '$45',
      description: '平均每客户月收入',
      icon: DollarSign,
      color: 'text-success-400'
    },
    {
      metric: '获客成本',
      value: '$120',
      description: '平均客户获取成本',
      icon: Users,
      color: 'text-warning-400'
    },
    {
      metric: '客户生命周期价值',
      value: '$1,620',
      description: '36个月LTV',
      icon: TrendingUp,
      color: 'text-accent-400'
    },
    {
      metric: '毛利率',
      value: '85%',
      description: 'SaaS业务毛利率',
      icon: Target,
      color: 'text-secondary-400'
    }
  ]

  return (
    <div className="space-y-12">
      {/* Page Header with Navigation */}
      <PageHeader
        title="商业模式"
        subtitle="盈利模式与竞争优势分析"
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
        <h3 className="text-2xl font-bold text-white mb-8 text-center">四大盈利模式</h3>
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
                  <h5 className="text-sm font-semibold text-gray-400 mb-2">具体内容：</h5>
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
        <h3 className="text-2xl font-bold text-white mb-8 text-center">关键商业指标</h3>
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
        <h3 className="text-2xl font-bold text-white mb-8 text-center">定价策略对比 (美元/月)</h3>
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
                formatter={(value) => [`$${value}`, '月费']}
                labelFormatter={(label) => `产品: ${label}`}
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
        <h3 className="text-2xl font-bold text-white mb-8 text-center">竞争对手分析</h3>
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
                  <p className="text-sm text-gray-300 mb-2">定价: {competitor.pricing}</p>
                  <p className="text-sm text-accent-400">模式: {competitor.model}</p>
                </div>

                <div>
                  <h5 className="font-semibold text-white mb-3">核心功能</h5>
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
                  <h5 className="font-semibold text-white mb-3">竞争优势</h5>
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
                      我们的产品
                    </div>
                  ) : (
                    <div className="bg-dark-800 border border-gray-500 text-gray-300 px-6 py-3 rounded-lg">
                      竞争对手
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

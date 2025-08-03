import { motion } from 'framer-motion'
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts'
import {
  TrendingUp,
  Users,
  DollarSign,
  Target,
  AlertTriangle,
  CheckCircle,
  Globe,
  BarChart3
} from 'lucide-react'
import PageHeader from './PageHeader'

const MarketAnalysis = ({ currentPage, totalPages, onPrevious, onNext, isFirst, isLast }) => {
  // TAM/SAM/SOM 数据
  const marketSizeData = [
    { name: 'TAM', value: 8795, label: '总市场容量', color: '#00D4FF', description: '$87.95亿' },
    { name: 'SAM', value: 500, label: '可服务市场', color: '#8B5CF6', description: '$4-5亿' },
    { name: 'SOM', value: 15, label: '可获取市场', color: '#F59E0B', description: '$128万-1548万' }
  ]

  // 市场增长数据
  const growthData = [
    { year: '2023', saas: 87.95, erp: 5.11 },
    { year: '2024', saas: 100.2, erp: 5.33 },
    { year: '2025', saas: 114.1, erp: 5.56 },
    { year: '2026', saas: 129.9, erp: 5.80 },
    { year: '2027', saas: 148.0, erp: 6.05 },
    { year: '2028', saas: 168.5, erp: 6.31 },
    { year: '2029', saas: 191.8, erp: 6.58 },
    { year: '2030', saas: 199.9, erp: 12.36 }
  ]

  // 客户分布数据
  const customerData = [
    { segment: '零售小店', count: 800000, percentage: 53, color: '#00D4FF' },
    { segment: '生鲜商超', count: 320000, percentage: 21, color: '#8B5CF6' },
    { segment: '餐饮店', count: 100000, percentage: 7, color: '#10B981' },
    { segment: '批发店', count: 100000, percentage: 7, color: '#F59E0B' },
    { segment: '供应商', count: 75000, percentage: 5, color: '#EF4444' },
    { segment: '其他', count: 105000, percentage: 7, color: '#6B7280' }
  ]

  const painPoints = [
    {
      category: '小微商户痛点',
      icon: Users,
      color: 'from-accent-400 to-accent-600',
      points: [
        { issue: '现金为主，数字脱节', impact: '83%以上传统便利店不接收电子支付' },
        { issue: '高库存损耗', impact: '库存损耗率全球已上升至1.6%' },
        { issue: '手工盘点，效率低错漏高', impact: '主要依赖Excel/笔纸管理库存' },
        { issue: '资信薄弱难贷款', impact: '小微商贷申请失败率高达80%' }
      ]
    },
    {
      category: '批发商/供应商痛点',
      icon: DollarSign,
      color: 'from-warning-400 to-warning-600',
      points: [
        { issue: '现金结算周期长、坏账难控', impact: '客户常延迟付款到30-120天' },
        { issue: '订货无数据指导', impact: '零售商补货缺计划，难预测需求波动' },
        { issue: '获客困难，市场关系松散', impact: '数百家零售端非稳定签约' },
        { issue: '数字基础薄弱', impact: '多为线下仓库、电话、WhatsApp沟通' }
      ]
    }
  ]

  const COLORS = ['#00D4FF', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#6B7280']

  return (
    <div className="space-y-12">
      {/* Page Header with Navigation */}
      <PageHeader
        title="市场分析"
        subtitle="墨西哥SaaS和ERP市场机会深度分析"
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevious={onPrevious}
        onNext={onNext}
        isFirst={isFirst}
        isLast={isLast}
      />

      {/* Market Size Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {marketSizeData.map((market, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-6 text-center hover:border-accent-500/40 transition-all duration-300 group"
          >
            <div
              className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300"
              style={{ backgroundColor: market.color }}
            >
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{market.name}</h3>
            <p className="text-gray-400 text-sm mb-3">{market.label}</p>
            <p className="text-2xl font-bold text-white">{market.description}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Market Growth Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h3 className="text-2xl font-bold text-white mb-6 text-center">市场增长趋势 (2023-2030)</h3>
        <div className="bg-dark-900/50 rounded-xl p-6">
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="year" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #00D4FF',
                  borderRadius: '8px',
                  color: '#FFFFFF'
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="saas"
                stroke="#00D4FF"
                strokeWidth={3}
                name="SaaS市场 (亿美元)"
                dot={{ fill: '#00D4FF', strokeWidth: 2, r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="erp"
                stroke="#8B5CF6"
                strokeWidth={3}
                name="ERP市场 (亿美元)"
                dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Customer Segments */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h3 className="text-2xl font-bold text-white mb-6 text-center">目标客户分布</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-dark-900/50 rounded-xl p-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={customerData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ segment, percentage }) => `${segment}: ${percentage}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="percentage"
                >
                  {customerData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value}%`, '占比']}
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #00D4FF',
                    borderRadius: '8px',
                    color: '#FFFFFF'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
            {customerData.map((customer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="flex items-center justify-between bg-dark-900/30 border border-accent-500/10 rounded-lg p-4 hover:border-accent-500/30 transition-all duration-300"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: customer.color }}
                  ></div>
                  <span className="text-white font-medium">{customer.segment}</span>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">{customer.count.toLocaleString()}家</p>
                  <p className="text-gray-400 text-sm">{customer.percentage}%</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Pain Points Analysis */}
      <div className="space-y-8">
        {painPoints.map((category, categoryIndex) => {
          const Icon = category.icon
          return (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + categoryIndex * 0.2 }}
              className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center shadow-glow`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{category.category}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.points.map((point, pointIndex) => (
                  <motion.div
                    key={pointIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4 + categoryIndex * 0.2 + pointIndex * 0.1 }}
                    className="bg-dark-900/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
                  >
                    <h4 className="text-lg font-semibold text-white mb-3">{point.issue}</h4>
                    <p className="text-gray-300 text-sm">{point.impact}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Key Market Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl p-6 text-white text-center">
          <TrendingUp className="w-8 h-8 mx-auto mb-3" />
          <h4 className="text-lg font-bold mb-2">SaaS增长率</h4>
          <p className="text-3xl font-bold">13.9%</p>
          <p className="text-accent-100">年复合增长率</p>
        </div>

        <div className="bg-gradient-to-r from-success-500 to-success-600 rounded-xl p-6 text-white text-center">
          <BarChart3 className="w-8 h-8 mx-auto mb-3" />
          <h4 className="text-lg font-bold mb-2">ERP增长率</h4>
          <p className="text-3xl font-bold">4.3%</p>
          <p className="text-success-100">年复合增长率</p>
        </div>

        <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-xl p-6 text-white text-center">
          <Target className="w-8 h-8 mx-auto mb-3" />
          <h4 className="text-lg font-bold mb-2">目标转换率</h4>
          <p className="text-3xl font-bold">5-10%</p>
          <p className="text-secondary-100">预期市场渗透</p>
        </div>
      </motion.div>
    </div>
  )
}

export default MarketAnalysis

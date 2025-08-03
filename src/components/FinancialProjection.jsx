import { motion } from 'framer-motion'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts'
import { TrendingUp, DollarSign, Users, Target } from 'lucide-react'

const FinancialProjection = () => {
  // 4年发展计划数据
  const developmentPlan = [
    {
      year: '第一年',
      customers: 100,
      revenue: 50000,
      goals: ['完成高级系统开发', '错账率下降90%', '获取100个种子用户'],
      keyMetrics: { errorReduction: 90, customers: 100, features: 'AI库存预警' }
    },
    {
      year: '第二年', 
      customers: 1000,
      revenue: 500000,
      goals: ['发票报税功能极致化', '生鲜损耗率降至18%', '获取1000个客户'],
      keyMetrics: { invoiceRate: 100, lossReduction: 12, customers: 1000 }
    },
    {
      year: '第三年',
      customers: 5000, 
      revenue: 2500000,
      goals: ['开辟供应链金融', '利率控制到15%', 'B2B2C模式跑通'],
      keyMetrics: { financeRate: 15, customers: 5000, businessModel: 'B2B2C' }
    },
    {
      year: '第四年',
      customers: 20000,
      revenue: 10000000, 
      goals: ['占据5%市场份额', '客户续费率80%', '业务线拆分'],
      keyMetrics: { marketShare: 5, renewalRate: 80, customers: 20000 }
    }
  ]

  // 投资回报预测
  const returnProjection = [
    { scenario: '保守', arr: 2.0, valuation: 12, return: 4.8, irr: 48 },
    { scenario: '中性', arr: 3.0, valuation: 19.5, return: 7.8, irr: 73 },
    { scenario: '乐观', arr: 5.0, valuation: 35, return: 14, irr: 93 }
  ]

  // 资金用途分配
  const fundingAllocation = [
    { category: '技术研发', amount: 150000, percentage: 30, color: '#8884d8' },
    { category: '市场推广', amount: 150000, percentage: 30, color: '#82ca9d' },
    { category: '团队建设', amount: 100000, percentage: 20, color: '#ffc658' },
    { category: '本土化合规', amount: 50000, percentage: 10, color: '#ff7300' },
    { category: '风险储备', amount: 50000, percentage: 10, color: '#00ff88' }
  ]

  // 收入增长预测
  const revenueGrowth = [
    { year: 2025, revenue: 0.05, customers: 100 },
    { year: 2026, revenue: 0.5, customers: 1000 },
    { year: 2027, revenue: 2.5, customers: 5000 },
    { year: 2028, revenue: 10, customers: 20000 }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-4">财务预测</h1>
        <p className="text-xl text-gray-600">4年发展计划与投资回报分析</p>
      </motion.div>

      {/* Key Financial Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <div className="bg-gradient-to-r from-green-400 to-green-600 rounded-xl p-6 text-white">
          <DollarSign className="w-8 h-8 mb-3" />
          <h3 className="text-lg font-bold mb-1">融资需求</h3>
          <p className="text-2xl font-bold">$50万</p>
          <p className="text-green-100 text-sm">种子轮融资</p>
        </div>
        
        <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl p-6 text-white">
          <TrendingUp className="w-8 h-8 mb-3" />
          <h3 className="text-lg font-bold mb-1">预期IRR</h3>
          <p className="text-2xl font-bold">73%</p>
          <p className="text-blue-100 text-sm">年化收益率</p>
        </div>
        
        <div className="bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl p-6 text-white">
          <Users className="w-8 h-8 mb-3" />
          <h3 className="text-lg font-bold mb-1">4年客户数</h3>
          <p className="text-2xl font-bold">20,000</p>
          <p className="text-purple-100 text-sm">付费客户</p>
        </div>
        
        <div className="bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl p-6 text-white">
          <Target className="w-8 h-8 mb-3" />
          <h3 className="text-lg font-bold mb-1">投资回报</h3>
          <p className="text-2xl font-bold">7.8倍</p>
          <p className="text-orange-100 text-sm">中性预期</p>
        </div>
      </motion.div>

      {/* Revenue Growth Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl p-6 shadow-lg"
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-6">收入增长预测</h3>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={revenueGrowth}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip
              formatter={(value, name) => [
                name === 'revenue' ? `$${value.toFixed(1)}M` : value.toLocaleString(),
                name === 'revenue' ? '年收入' : '客户数量'
              ]}
            />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stackId="1"
              stroke="#8884d8" 
              fill="#8884d8"
              name="收入 (百万美元)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Development Timeline & Funding Allocation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* Funding Allocation */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-6">资金用途分配</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={fundingAllocation}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, percentage }) => `${category} ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="amount"
              >
                {fundingAllocation.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`$${(value / 1000).toFixed(0)}K`, '金额']} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Return Scenarios */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-6">投资回报情景分析</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={returnProjection}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="scenario" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="return" fill="#8884d8" name="投资回报倍数" />
              <Bar dataKey="irr" fill="#82ca9d" name="年化IRR %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Development Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white rounded-xl p-6 shadow-lg"
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-6">4年发展时间线</h3>
        <div className="space-y-6">
          {developmentPlan.map((phase, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="border-l-4 border-blue-500 pl-6 py-4 bg-gray-50 rounded-r-lg"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">{phase.year}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-sm text-gray-600">目标客户数</p>
                      <p className="text-lg font-semibold text-blue-600">{phase.customers.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">预期收入</p>
                      <p className="text-lg font-semibold text-green-600">${(phase.revenue / 1000000).toFixed(1)}M</p>
                    </div>
                  </div>
                  <ul className="space-y-1">
                    {phase.goals.map((goal, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default FinancialProjection

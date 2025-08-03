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

const OperationPlan = () => {
  const yearlyPlans = [
    {
      year: '第一年',
      theme: '基础建设与种子用户',
      color: 'from-accent-400 to-accent-600',
      goals: [
        {
          category: '产品开发',
          target: '完成高级层次系统开发，全力攻克现金自动化',
          result: '错账率下降90%',
          icon: Zap
        },
        {
          category: 'AI功能',
          target: '上线AI库存预警',
          result: '跑通从损耗率识别到预警的流程',
          icon: BarChart3
        },
        {
          category: '客户获取',
          target: '种子客户垂直锁定，启动市场推广',
          result: '获取前100个种子用户',
          icon: Users
        }
      ]
    },
    {
      year: '第二年',
      theme: '功能完善与规模扩张',
      color: 'from-success-400 to-success-600',
      goals: [
        {
          category: '本地化',
          target: '在发票、报税等功能上做到极致',
          result: '电子发票通过率100%；生鲜损耗率从30%下降到18%',
          icon: CheckCircle
        },
        {
          category: '客服体系',
          target: '建设双语客服团队提供7*24小时在线支持',
          result: '建设在线支持团队使服务水准远超同行业竞争对手',
          icon: Users
        },
        {
          category: '用户增长',
          target: '经营规模扩张，内容社区建设',
          result: '获取前1000个客户，跑通内容社区功能',
          icon: TrendingUp
        }
      ]
    },
    {
      year: '第三年',
      theme: '业务拓展与生态建设',
      color: 'from-warning-400 to-warning-600',
      goals: [
        {
          category: '供应链金融',
          target: '开辟供应链金融，通过优秀的经营数据与库存质押贷款',
          result: '跑通供应链金融流程；绑定金融机构推出联名贷款产品',
          icon: DollarSign
        },
        {
          category: 'B2B2C模式',
          target: 'B2B2C模式尝试，从商家到C端用户全流程融会贯通',
          result: '跑通B2B2C业务模式（用户在线下单预约、到店取货）',
          icon: Globe
        },
        {
          category: '社区运营',
          target: '内容社区持续活跃',
          result: '月均商户发布2条以上；拼团月度参与率35%左右',
          icon: Building2
        }
      ]
    },
    {
      year: '第四年',
      theme: '市场领导与业务分拆',
      color: 'from-secondary-400 to-secondary-600',
      goals: [
        {
          category: '业务分拆',
          target: '拆分业务线',
          result: '供应链金融业务剥离，规避风险',
          icon: Target
        },
        {
          category: '市场份额',
          target: '占据墨西哥小型商户收银市场可观份额',
          result: '占据5%以上的市场份额',
          icon: Award
        },
        {
          category: '客户留存',
          target: '续费率达到新的突破',
          result: '客户续费率达80%以上',
          icon: CheckCircle
        }
      ]
    }
  ]

  const businessLines = [
    {
      name: 'SaaS收银系统',
      description: '核心的智能收银和ERP功能',
      timeline: '第1年上线',
      revenue: '订阅费用',
      status: 'active',
      color: 'from-accent-400 to-accent-600'
    },
    {
      name: 'AI增值服务',
      description: '智能分析、预测和推荐服务',
      timeline: '第2年完善',
      revenue: '服务费用',
      status: 'development',
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      name: '供应链金融',
      description: '基于数据的金融服务',
      timeline: '第3年推出',
      revenue: '佣金抽成',
      status: 'planning',
      color: 'from-warning-400 to-warning-600'
    },
    {
      name: '商户聚合平台',
      description: 'B2B2C电商和社区平台',
      timeline: '第3-4年',
      revenue: '平台抽成',
      status: 'planning',
      color: 'from-success-400 to-success-600'
    }
  ]

  const keyMetrics = [
    {
      metric: '客户数量',
      year1: '100',
      year2: '1,000',
      year3: '5,000',
      year4: '20,000',
      unit: '家',
      icon: Users,
      color: 'text-accent-400'
    },
    {
      metric: '月收入',
      year1: '$6,400',
      year2: '$64,000',
      year3: '$320,000',
      year4: '$1,280,000',
      unit: '',
      icon: DollarSign,
      color: 'text-success-400'
    },
    {
      metric: '市场份额',
      year1: '0.01%',
      year2: '0.1%',
      year3: '0.5%',
      year4: '5%',
      unit: '',
      icon: Target,
      color: 'text-warning-400'
    },
    {
      metric: '团队规模',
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
    { month: 3, title: '完成种子轮融资', status: 'target' },
    { month: 6, title: '产品MVP上线', status: 'target' },
    { month: 9, title: '获得前10个付费客户', status: 'target' },
    { month: 12, title: '达到100个客户里程碑', status: 'target' },
    { month: 18, title: '启动A轮融资', status: 'future' },
    { month: 24, title: '实现盈亏平衡', status: 'future' },
    { month: 36, title: '推出供应链金融服务', status: 'future' },
    { month: 48, title: '考虑IPO或并购退出', status: 'future' }
  ]

  return (
    <div className="space-y-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-white mb-4">
          运营与发展计划
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          四年发展规划，从基础建设到市场领导，逐步构建完整的商业生态系统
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
                          <p className="text-success-300 text-sm font-medium">预期结果：</p>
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
        <h2 className="text-2xl font-bold text-white mb-8 text-center">四大业务线规划</h2>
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
                  {line.status === 'active' ? '进行中' :
                   line.status === 'development' ? '开发中' : '规划中'}
                </span>
              </div>
              <p className="text-gray-300 text-sm mb-3">{line.description}</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">时间线：</span>
                  <span className="text-accent-300 text-sm">{line.timeline}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">收入模式：</span>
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
        <h2 className="text-2xl font-bold text-white mb-8 text-center">关键指标预测</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-accent-500/20">
                <th className="text-left text-white font-semibold py-3">指标</th>
                <th className="text-center text-white font-semibold py-3">第1年</th>
                <th className="text-center text-white font-semibold py-3">第2年</th>
                <th className="text-center text-white font-semibold py-3">第3年</th>
                <th className="text-center text-white font-semibold py-3">第4年</th>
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
        <h2 className="text-2xl font-bold text-white mb-8 text-center">关键里程碑</h2>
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
                    <span className="text-accent-400 text-sm">{milestone.month}个月</span>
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

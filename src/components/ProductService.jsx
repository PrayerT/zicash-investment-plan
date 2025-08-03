import { motion } from 'framer-motion'
import { 
  Smartphone,
  Cloud,
  Brain,
  Shield,
  Zap,
  BarChart3,
  CreditCard,
  Package,
  Users,
  TrendingUp,
  Globe,
  CheckCircle
} from 'lucide-react'

const ProductService = () => {
  const coreFeatures = [
    {
      icon: Smartphone,
      title: '移动优先设计',
      description: '专为移动设备优化的收银界面，支持平板和手机操作',
      color: 'from-accent-400 to-accent-600'
    },
    {
      icon: Cloud,
      title: '云端部署',
      description: '无需硬件投资，即开即用的云端SaaS服务',
      color: 'from-primary-400 to-primary-600'
    },
    {
      icon: Brain,
      title: 'AI智能分析',
      description: '基于机器学习的库存预警和销售预测',
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      icon: Shield,
      title: '数据安全',
      description: '企业级加密，符合墨西哥数据保护法规',
      color: 'from-success-400 to-success-600'
    },
    {
      icon: CreditCard,
      title: '多支付方式',
      description: '支持现金、银行卡、移动支付等多种支付方式',
      color: 'from-warning-400 to-warning-600'
    },
    {
      icon: BarChart3,
      title: '实时报表',
      description: '实时销售数据分析和可视化报表',
      color: 'from-danger-400 to-danger-600'
    }
  ]

  const technicalAdvantages = [
    {
      title: '轻量化架构',
      description: '相比传统ERP系统，我们的解决方案更轻便、更易用',
      icon: '⚡'
    },
    {
      title: '本地化优势',
      description: '深度适配墨西哥本地业务需求和法规要求',
      icon: '🇲🇽'
    },
    {
      title: '融合创新',
      description: '融合收银、库存、财务、营销等多个业务模块',
      icon: '🔗'
    },
    {
      title: 'AI驱动',
      description: '基于AI的智能推荐和预测分析能力',
      icon: '🤖'
    }
  ]

  const useCases = [
    {
      title: '小型零售店',
      scenario: '墨西哥城小型零售店店主',
      description: '使用Zicash移动POS应用为顾客结账，自动记录销售额和库存变动。每月末一键生成西班牙语销售报表和官方电子发票用于报税。',
      benefits: ['自动库存管理', '一键报税', '数字化转型'],
      icon: '🏪'
    },
    {
      title: '批发商',
      scenario: 'Central de Abasto批发商',
      description: '服务50-80家零售商，使用Zicash自动同步订单和出货量，系统自动计算库存预警和推荐补货量。',
      benefits: ['智能补货', '订单管理', '客户信用评分'],
      icon: '📦'
    },
    {
      title: '供应商',
      scenario: '大型农贸批发中心供应商',
      description: '系统自动聚合下游商户订单和销售数据，生成智能补货建议，支持数据驱动的供应链金融服务。',
      benefits: ['需求预测', '供应链金融', '数据洞察'],
      icon: '🚛'
    }
  ]

  const roadmap = [
    {
      phase: '第一年',
      title: '基础功能完善',
      goals: ['完成高级系统开发', '上线AI库存预警', '获取100个种子用户'],
      status: 'planning'
    },
    {
      phase: '第二年',
      title: '功能深化',
      goals: ['电子发票100%通过率', '建设双语客服团队', '获取1000个客户'],
      status: 'future'
    },
    {
      phase: '第三年',
      title: '业务拓展',
      goals: ['开辟供应链金融', 'B2B2C模式尝试', '内容社区建设'],
      status: 'future'
    },
    {
      phase: '第四年',
      title: '规模化',
      goals: ['拆分业务线', '占据5%市场份额', '客户续费率80%+'],
      status: 'future'
    }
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
          产品与服务介绍
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          基于云端的轻量化智能收银SaaS系统，融合AI技术，为墨西哥中小商户提供全方位数字化解决方案
        </p>
      </motion.div>

      {/* Core Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">核心功能</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-dark-900/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 mb-4 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Technical Advantages */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-accent-500/10 to-secondary-500/10 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">技术优势</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technicalAdvantages.map((advantage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="text-center"
            >
              <div className="text-4xl mb-4">{advantage.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{advantage.title}</h3>
              <p className="text-gray-300 text-sm">{advantage.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Use Cases */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">应用场景</h2>
        <div className="space-y-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 + index * 0.2 }}
              className="bg-dark-900/30 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{useCase.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{useCase.title}</h3>
                  <p className="text-accent-400 font-medium mb-3">{useCase.scenario}</p>
                  <p className="text-gray-300 mb-4">{useCase.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {useCase.benefits.map((benefit, idx) => (
                      <span
                        key={idx}
                        className="bg-accent-500/20 text-accent-300 px-3 py-1 rounded-full text-sm border border-accent-500/30"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Development Roadmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">发展路线图</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roadmap.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 + index * 0.1 }}
              className="relative"
            >
              <div className="bg-dark-900/50 border border-accent-500/20 rounded-xl p-6 hover:border-accent-500/40 transition-all duration-300">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-white mb-2">{phase.phase}</h3>
                  <p className="text-accent-400 font-medium">{phase.title}</p>
                </div>
                <ul className="space-y-2">
                  {phase.goals.map((goal, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-success-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {index < roadmap.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-accent-500/30"></div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default ProductService

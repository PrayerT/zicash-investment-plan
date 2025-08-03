import { motion } from 'framer-motion'
import { 
  Target,
  Users,
  Megaphone,
  Globe,
  MessageCircle,
  Video,
  Share2,
  TrendingUp,
  MapPin,
  Handshake,
  Search,
  UserCheck
} from 'lucide-react'

const MarketingStrategy = () => {
  const entryStrategy = [
    {
      icon: MapPin,
      title: '华人商超聚集区',
      description: '优先进入华人商户集中的区域，利用文化认同和信任基础',
      priority: 'high',
      color: 'from-accent-400 to-accent-600'
    },
    {
      icon: Users,
      title: '墨西哥小微商户',
      description: '重点关注生鲜商超和零售小店，解决其数字化痛点',
      priority: 'high',
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      icon: Target,
      title: '垂直市场渗透',
      description: '从特定行业和区域开始，逐步扩展到更广泛的市场',
      priority: 'medium',
      color: 'from-warning-400 to-warning-600'
    }
  ]

  const channels = [
    {
      icon: Handshake,
      title: '华人商会合作',
      description: '与当地华人商会建立合作关系，通过信任网络推广',
      tactics: ['商会活动参与', '会员推荐计划', '联合营销活动'],
      color: 'text-accent-400'
    },
    {
      icon: TrendingUp,
      title: '行业活动参与',
      description: '参加零售、餐饮等行业展会和会议，建立品牌知名度',
      tactics: ['展会参展', '行业论坛演讲', '案例分享'],
      color: 'text-success-400'
    },
    {
      icon: Search,
      title: '在线营销',
      description: '通过SEO/SEM等数字营销手段获取线上流量',
      tactics: ['搜索引擎优化', '付费广告投放', '内容营销'],
      color: 'text-warning-400'
    },
    {
      icon: UserCheck,
      title: '地推组合拳',
      description: '组建本地化团队，进行精准的线下推广',
      tactics: ['门店拜访', '产品演示', '试用推广'],
      color: 'text-secondary-400'
    }
  ]

  const socialMedia = [
    {
      platform: 'WhatsApp Business',
      usage: '48%商家使用率',
      strategy: '建立B2B社区群组，提供补货提醒和微培训',
      icon: '💬',
      color: 'from-success-400 to-success-600'
    },
    {
      platform: 'Instagram Reels / TikTok',
      usage: '社交电商前沿',
      strategy: '发布快节奏案例视频，展示产品使用效果',
      icon: '📱',
      color: 'from-secondary-400 to-secondary-600'
    },
    {
      platform: 'Facebook Groups',
      usage: '90%企业使用',
      strategy: '建立商户交流群，分享经验和最佳实践',
      icon: '👥',
      color: 'from-primary-400 to-primary-600'
    },
    {
      platform: 'LinkedIn / YouTube',
      usage: 'B2B专业平台',
      strategy: '发布白皮书、行业报告和教学视频',
      icon: '🎥',
      color: 'from-warning-400 to-warning-600'
    }
  ]

  const brandStrategy = [
    {
      dimension: '本地融合',
      current: '通用工具，SAT模板',
      solution: '深度本地化（CXP、商业协会联合接入）',
      advantage: '更贴近本地需求'
    },
    {
      dimension: '供应链金融内嵌',
      current: '银行外部贷款资源',
      solution: '赊购额度即开即用，运营数据+授信闭环',
      advantage: '一站式金融服务'
    },
    {
      dimension: '客户认知',
      current: '线上讲座/系统文档',
      solution: '地推+WhatsApp视频教学+本地pilot场',
      advantage: '更直观的用户教育'
    },
    {
      dimension: '定价vs功能性价比',
      current: '相对高，符合法人企业结构',
      solution: '面向小店，用户规模多级折扣，性价比高',
      advantage: '更适合小微商户'
    }
  ]

  const customerLifecycle = [
    {
      stage: '获客',
      description: '通过多渠道营销获取潜在客户',
      metrics: ['获客成本', '转化率', '渠道效果'],
      color: 'from-accent-400 to-accent-600'
    },
    {
      stage: '激活',
      description: '帮助新用户快速上手和体验价值',
      metrics: ['激活率', '首次使用时间', '功能采用率'],
      color: 'from-success-400 to-success-600'
    },
    {
      stage: '留存',
      description: '提供持续价值，保持用户活跃度',
      metrics: ['月活跃率', '功能使用深度', '客户满意度'],
      color: 'from-warning-400 to-warning-600'
    },
    {
      stage: '增长',
      description: '推动用户升级和推荐新客户',
      metrics: ['升级率', '推荐率', 'NPS得分'],
      color: 'from-secondary-400 to-secondary-600'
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
          营销与销售策略
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          基于墨西哥本地市场特点，制定多渠道、本土化的营销策略，实现快速市场渗透和用户增长
        </p>
      </motion.div>

      {/* Market Entry Strategy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">市场进入策略</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {entryStrategy.map((strategy, index) => {
            const Icon = strategy.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-dark-900/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 mb-4 bg-gradient-to-r ${strategy.color} rounded-lg flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-white">{strategy.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    strategy.priority === 'high' ? 'bg-danger-500/20 text-danger-300' :
                    strategy.priority === 'medium' ? 'bg-warning-500/20 text-warning-300' :
                    'bg-success-500/20 text-success-300'
                  }`}>
                    {strategy.priority === 'high' ? '高优先级' : 
                     strategy.priority === 'medium' ? '中优先级' : '低优先级'}
                  </span>
                </div>
                <p className="text-gray-300 text-sm">{strategy.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Channel Strategy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">渠道策略</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {channels.map((channel, index) => {
            const Icon = channel.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="bg-dark-900/30 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <Icon className={`w-8 h-8 ${channel.color} mt-1`} />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">{channel.title}</h3>
                    <p className="text-gray-300 mb-4">{channel.description}</p>
                    <div className="space-y-2">
                      {channel.tactics.map((tactic, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-accent-400 rounded-full"></div>
                          <span className="text-sm text-gray-400">{tactic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Social Media Strategy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-gradient-to-r from-accent-500/10 to-secondary-500/10 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">社交媒体推广</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialMedia.map((platform, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-800/50 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{platform.icon}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">{platform.platform}</h3>
                  <p className="text-accent-400 text-sm mb-3">{platform.usage}</p>
                  <p className="text-gray-300 text-sm">{platform.strategy}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Brand Strategy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="bg-dark-800/30 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">品牌差异化策略</h2>
        <div className="space-y-6">
          {brandStrategy.map((strategy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6 + index * 0.1 }}
              className="bg-dark-900/30 border border-accent-500/10 rounded-xl p-6 hover:border-accent-500/30 transition-all duration-300"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                <div>
                  <h3 className="text-lg font-semibold text-white">{strategy.dimension}</h3>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">主流产品</p>
                  <p className="text-gray-300 text-sm">{strategy.current}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">我们的方案</p>
                  <p className="text-accent-300 text-sm">{strategy.solution}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">竞争优势</p>
                  <p className="text-success-300 text-sm">{strategy.advantage}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Customer Lifecycle Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="bg-dark-800/50 backdrop-blur-sm border border-accent-500/20 rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8 text-center">客户生命周期管理</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {customerLifecycle.map((stage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2 + index * 0.1 }}
              className="text-center"
            >
              <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${stage.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-glow`}>
                {index + 1}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{stage.stage}</h3>
              <p className="text-gray-300 text-sm mb-4">{stage.description}</p>
              <div className="space-y-1">
                {stage.metrics.map((metric, idx) => (
                  <div key={idx} className="text-xs text-gray-400">{metric}</div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default MarketingStrategy

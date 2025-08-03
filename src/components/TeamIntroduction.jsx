import { motion } from 'framer-motion'
import { 
  User, 
  Mail, 
  Briefcase, 
  Award, 
  Target, 
  Heart,
  Code,
  TrendingUp,
  Users,
  Globe
} from 'lucide-react'

const TeamIntroduction = () => {
  const teamMembers = [
    {
      name: '汤致远',
      role: '创始人兼CEO',
      title: '技术战略与跨境架构专家',
      avatar: '/api/placeholder/150/150',
      experience: [
        '曾任黑鲨团队高级技术经理',
        '负责搭建底层框架，支撑全球百万设备稳定运行',
        '系统并发能力提升150%',
        '跨境电商创业团队技术负责人/全栈工程师',
        '主导电商底层框架0-1搭建并迭代'
      ],
      skills: ['技术架构', '团队管理', '跨境业务', '系统优化'],
      icon: Code,
      color: 'from-blue-400 to-blue-600'
    },
    {
      name: '孙博文',
      role: '联合创始人兼产品经理',
      title: '商业化产品与规模化增长专家',
      avatar: '/api/placeholder/150/150',
      experience: [
        '打造月流水1.5亿级别互联网平台',
        '上线90天实现盈亏平衡',
        '主导多形态产品0-1搭建与公司产品体系构建',
        '多次产品矩阵搭建→核心系统设计与商业模式跑通',
        '独立完成多个央企、国企的ERP系统建设'
      ],
      skills: ['产品设计', '商业模式', 'ERP系统', '项目管理'],
      icon: TrendingUp,
      color: 'from-purple-400 to-purple-600'
    }
  ]

  const companyValues = [
    {
      icon: Target,
      title: '使命',
      description: '成为拉美商业生态的智能中枢，让每一笔交易都点燃增长引擎',
      color: 'text-blue-500'
    },
    {
      icon: Globe,
      title: '愿景', 
      description: '通过极致本土化的数字工具，让墨西哥中小商户零门槛接入全球贸易网络',
      color: 'text-green-500'
    },
    {
      icon: Heart,
      title: '价值观',
      description: '以客户为中心，用技术创造价值，让商业更简单',
      color: 'text-red-500'
    }
  ]

  const organizationPlan = [
    {
      role: '开发团队',
      count: 3,
      description: '负责产品技术开发和系统架构',
      skills: ['React/Node.js', 'AI/ML', '云架构', '移动开发']
    },
    {
      role: '产品经理',
      count: 1,
      description: '负责产品规划和用户体验设计',
      skills: ['产品设计', '用户研究', '数据分析', '项目管理']
    },
    {
      role: '墨西哥顾问',
      count: 1,
      description: '负责本地化合规和市场拓展',
      skills: ['本地法规', '商务拓展', '文化适配', '政府关系']
    },
    {
      role: '财务外包',
      count: 1,
      description: '委托专业代账公司处理财务事务',
      skills: ['财务管理', '税务筹划', '合规审计', '成本控制']
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-4">团队介绍</h1>
        <p className="text-xl text-gray-600">经验丰富的创业团队，专注于技术创新与商业增长</p>
      </motion.div>

      {/* Company Vision & Mission */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {companyValues.map((value, index) => {
          const Icon = value.icon
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl p-6 shadow-lg text-center"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4 ${value.color}`}>
                <Icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Core Team Members */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">核心团队成员</h2>
        {teamMembers.map((member, index) => {
          const Icon = member.icon
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Member Info */}
                <div className="text-center lg:text-left">
                  <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r ${member.color} mb-4`}>
                    <Icon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-lg font-semibold text-blue-600 mb-2">{member.role}</p>
                  <p className="text-gray-600 mb-4">{member.title}</p>
                  
                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    {member.skills.map((skill, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div className="lg:col-span-2">
                  <h4 className="text-lg font-bold text-gray-800 mb-4">工作经历与成就</h4>
                  <ul className="space-y-3">
                    {member.experience.map((exp, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-gray-700 leading-relaxed">{exp}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Organization Plan */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl p-8 shadow-lg"
      >
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">团队组建计划</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {organizationPlan.map((plan, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-center mb-4">
                <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <h3 className="text-lg font-bold text-gray-800">{plan.role}</h3>
                <p className="text-2xl font-bold text-blue-600">{plan.count}人</p>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 text-center">{plan.description}</p>
              
              <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-700">核心技能:</p>
                <div className="flex flex-wrap gap-1">
                  {plan.skills.map((skill, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                    >
                      {skill}
                    </span>
                  ))}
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
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white text-center"
      >
        <h2 className="text-2xl font-bold mb-4">联系我们</h2>
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>汤致远 - 创始人</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="w-5 h-5" />
            <span>联系邮箱待补充</span>
          </div>
          <div className="flex items-center space-x-2">
            <Briefcase className="w-5 h-5" />
            <span>Zicash SaaS项目</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default TeamIntroduction

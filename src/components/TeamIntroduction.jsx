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
import { useTranslation } from 'react-i18next'

const TeamIntroduction = () => {
  const { t } = useTranslation()
  const teamMembers = [
    {
      name: t('team.members.tangzhiyuan.name'),
      role: t('team.members.tangzhiyuan.role'),
      title: t('team.members.tangzhiyuan.title'),
      avatar: '/api/placeholder/150/150',
      experience: t('team.members.tangzhiyuan.experience', { returnObjects: true }),
      skills: t('team.members.tangzhiyuan.skills', { returnObjects: true }),
      icon: Code,
      color: 'from-blue-400 to-blue-600'
    },
    {
      name: t('team.members.sunbowen.name'),
      role: t('team.members.sunbowen.role'),
      title: t('team.members.sunbowen.title'),
      avatar: '/api/placeholder/150/150',
      experience: t('team.members.sunbowen.experience', { returnObjects: true }),
      skills: t('team.members.sunbowen.skills', { returnObjects: true }),
      icon: TrendingUp,
      color: 'from-purple-400 to-purple-600'
    }
  ]

  const companyValues = [
    {
      icon: Target,
      title: t('team.companyValues.mission.title'),
      description: t('team.companyValues.mission.description'),
      color: 'text-blue-500'
    },
    {
      icon: Globe,
      title: t('team.companyValues.vision.title'),
      description: t('team.companyValues.vision.description'),
      color: 'text-green-500'
    },
    {
      icon: Heart,
      title: t('team.companyValues.values.title'),
      description: t('team.companyValues.values.description'),
      color: 'text-red-500'
    }
  ]

  const organizationPlan = [
    {
      role: t('team.organizationPlan.developmentTeam.role'),
      count: t('team.organizationPlan.developmentTeam.count'),
      description: t('team.organizationPlan.developmentTeam.description'),
      skills: t('team.organizationPlan.developmentTeam.skills', { returnObjects: true })
    },
    {
      role: t('team.organizationPlan.productManager.role'),
      count: t('team.organizationPlan.productManager.count'),
      description: t('team.organizationPlan.productManager.description'),
      skills: t('team.organizationPlan.productManager.skills', { returnObjects: true })
    },
    {
      role: t('team.organizationPlan.mexicoConsultant.role'),
      count: t('team.organizationPlan.mexicoConsultant.count'),
      description: t('team.organizationPlan.mexicoConsultant.description'),
      skills: t('team.organizationPlan.mexicoConsultant.skills', { returnObjects: true })
    },
    {
      role: t('team.organizationPlan.financeOutsourcing.role'),
      count: t('team.organizationPlan.financeOutsourcing.count'),
      description: t('team.organizationPlan.financeOutsourcing.description'),
      skills: t('team.organizationPlan.financeOutsourcing.skills', { returnObjects: true })
    }
  ]

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{t('team.title')}</h1>
        <p className="text-xl text-gray-600">{t('team.subtitle')}</p>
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
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">{t('team.coreTeamTitle')}</h2>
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
                  <h4 className="text-lg font-bold text-gray-800 mb-4">{t('team.workExperienceTitle')}</h4>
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
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">{t('team.organizationPlanTitle')}</h2>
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
                <p className="text-2xl font-bold text-blue-600">{plan.count}{t('team.personUnit')}</p>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 text-center">{plan.description}</p>
              
              <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-700">{t('team.coreSkillsLabel')}</p>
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
        <h2 className="text-2xl font-bold mb-4">{t('team.contactTitle')}</h2>
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>{t('team.contact.founder')}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="w-5 h-5" />
            <span>{t('team.contact.email')}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Briefcase className="w-5 h-5" />
            <span>{t('team.contact.project')}</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default TeamIntroduction

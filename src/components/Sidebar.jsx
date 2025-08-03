import { motion } from 'framer-motion'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  FileText,
  TrendingUp,
  DollarSign,
  BarChart3,
  Users,
  Target,
  Briefcase,
  Menu,
  X,
  Building2,
  Package,
  Megaphone,
  Calendar,
  AlertTriangle,
  FileCheck,
  Home
} from 'lucide-react'
import LanguageSwitcher from './LanguageSwitcher'

const Sidebar = ({ activeSection, setActiveSection, isAuthenticated }) => {
  const { t } = useTranslation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const menuItems = [
    { id: 'cover', label: t('navigation.cover'), icon: Home },
    { id: 'summary', label: t('navigation.summary'), icon: FileText },
    { id: 'company', label: t('navigation.company'), icon: Building2 },
    { id: 'market', label: t('navigation.market'), icon: TrendingUp },
    { id: 'product', label: t('navigation.product'), icon: Package },
    { id: 'business', label: t('navigation.business'), icon: Briefcase },
    { id: 'marketing', label: t('navigation.marketing'), icon: Megaphone },
    { id: 'operation', label: t('navigation.operation'), icon: Calendar },
    { id: 'team', label: t('navigation.team'), icon: Users },
    { id: 'financial', label: t('navigation.financial'), icon: BarChart3 },
    { id: 'risk', label: t('navigation.risk'), icon: AlertTriangle },
    { id: 'appendix', label: t('navigation.appendix'), icon: FileCheck },
  ]

  // 获取当前页面在菜单中的索引
  const getCurrentIndex = () => menuItems.findIndex(item => item.id === activeSection)
  const currentIndex = getCurrentIndex()
  const totalPages = menuItems.length

  return (
    <>
      {/* Mobile Menu Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-dark-800/90 backdrop-blur-sm border border-accent-500/30 p-2 rounded-lg shadow-glow text-white"
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </motion.button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-70 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={{ x: -250 }}
        animate={{
          x: isMobileMenuOpen ? 0 : (window.innerWidth >= 1024 ? 0 : -250)
        }}
        className="fixed left-0 top-0 h-full w-64 bg-dark-900/95 backdrop-blur-xl border-r border-accent-500/20 shadow-2xl z-50 lg:z-10 flex flex-col"
      >
      {/* Logo Section */}
      <div className="p-6 border-b border-accent-500/20">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-glow animate-glow">
            <Target className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Zicash</h1>
            <p className="text-sm text-accent-300">{t('navigation.investmentPlan')}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-400">
            <span>{t('app.progress.title')}</span>
            <span>{currentIndex + 1}/{totalPages}</span>
          </div>
          <div className="w-full bg-dark-800 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-accent-500 to-secondary-500 h-2 rounded-full shadow-glow"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / totalPages) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="p-4 flex-1 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            const isActive = activeSection === item.id

            return (
              <li key={item.id}>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setActiveSection(item.id)
                    setIsMobileMenuOpen(false)
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-300 group ${
                    isActive
                      ? 'bg-gradient-to-r from-accent-500 to-secondary-500 text-white shadow-glow border border-accent-400/30'
                      : item.id !== 'cover' && !isAuthenticated
                      ? 'text-gray-500 cursor-not-allowed border border-transparent opacity-50'
                      : 'text-gray-300 hover:bg-dark-800/50 hover:text-white hover:border-accent-500/20 border border-transparent'
                  }`}
                  disabled={item.id !== 'cover' && !isAuthenticated}
                >
                  <Icon className={`w-5 h-5 transition-colors ${
                    isActive ? 'text-white' : 'text-gray-400 group-hover:text-accent-400'
                  }`} />
                  <span className="font-medium text-sm">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="ml-auto w-2 h-2 bg-white rounded-full"
                    />
                  )}
                </motion.button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-accent-500/20 mt-auto">
        <div className="space-y-3">
          {/* Language Switcher */}
          <div className="flex justify-center">
            <LanguageSwitcher />
          </div>

          {/* Company Info */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></div>
              <p className="text-xs text-gray-400">© 2025 Zicash</p>
            </div>
            <p className="text-xs text-accent-300">{t('app.companyTagline')}</p>
            <div className="flex justify-center space-x-1">
              <div className="w-1 h-1 bg-accent-500 rounded-full animate-pulse"></div>
              <div className="w-1 h-1 bg-secondary-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <div className="w-1 h-1 bg-primary-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
    </>
  )
}

export default Sidebar

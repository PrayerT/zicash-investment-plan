import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './i18n' // 导入i18n配置
import { useTranslation } from 'react-i18next'
import Sidebar from './components/Sidebar'
import PasswordModal from './components/PasswordModal'
import CoverPage from './components/CoverPage'
import ProjectSummary from './components/ProjectSummary'
import CompanyIntroduction from './components/CompanyIntroduction'
import MarketAnalysis from './components/MarketAnalysis'
import ProductService from './components/ProductService'
import BusinessModel from './components/BusinessModel'
import MarketingStrategy from './components/MarketingStrategy'
import OperationPlan from './components/OperationPlan'
import TeamIntroduction from './components/TeamIntroduction'
import FinancialProjection from './components/FinancialProjection'
import RiskAnalysis from './components/RiskAnalysis'
import Appendix from './components/Appendix'

function App() {
  const { t } = useTranslation()
  const [activeSection, setActiveSection] = useState('cover')
  const [isScrolling, setIsScrolling] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // 从sessionStorage读取认证状态（会话级别，关闭浏览器后失效）
    return sessionStorage.getItem('zicash_authenticated') === 'true'
  })
  const [showPasswordModal, setShowPasswordModal] = useState(false)

  // 页面顺序定义
  const pageOrder = [
    'cover', 'summary', 'company', 'market', 'product', 'business',
    'marketing', 'operation', 'team', 'financial', 'risk', 'appendix'
  ]

  // 获取当前页面索引
  const getCurrentPageIndex = () => pageOrder.indexOf(activeSection)

  // 认证相关函数
  const handleAuthSuccess = () => {
    setIsAuthenticated(true)
    setShowPasswordModal(false)
    // 保存认证状态到sessionStorage
    sessionStorage.setItem('zicash_authenticated', 'true')
    // 认证成功后跳转到项目摘要页
    setActiveSection('summary')
  }

  const handleAuthRequired = () => {
    if (!isAuthenticated) {
      setShowPasswordModal(true)
      return false
    }
    return true
  }

  // 检查页面是否需要认证
  const requiresAuth = (section) => {
    return section !== 'cover'
  }

  // 滚动到顶部的函数
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  // 导航到上一页
  const goToPreviousPage = () => {
    const currentIndex = getCurrentPageIndex()
    if (currentIndex > 0) {
      const targetSection = pageOrder[currentIndex - 1]
      if (requiresAuth(targetSection) && !handleAuthRequired()) {
        return
      }
      setActiveSection(targetSection)
    }
  }

  // 导航到下一页
  const goToNextPage = () => {
    const currentIndex = getCurrentPageIndex()
    if (currentIndex < pageOrder.length - 1) {
      const targetSection = pageOrder[currentIndex + 1]
      if (requiresAuth(targetSection) && !handleAuthRequired()) {
        return
      }
      setActiveSection(targetSection)
    }
  }

  // 安全的页面切换函数
  const navigateToSection = (section) => {
    if (requiresAuth(section) && !handleAuthRequired()) {
      return
    }
    setActiveSection(section)
  }





  // 监听页面切换，自动滚动到顶部
  useEffect(() => {
    setIsScrolling(true)

    // 延迟滚动，确保页面内容已经渲染
    const timer = setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })

      // 滚动完成后隐藏指示器
      setTimeout(() => {
        setIsScrolling(false)
      }, 500)
    }, 150)

    return () => clearTimeout(timer)
  }, [activeSection])

  // 获取页面信息
  const getPageInfo = () => {
    const currentIndex = getCurrentPageIndex()
    const totalPages = pageOrder.length
    return {
      current: currentIndex + 1,
      total: totalPages,
      isFirst: currentIndex === 0,
      isLast: currentIndex === totalPages - 1
    }
  }

  const renderContent = () => {
    const navigationProps = {
      currentPage: pageInfo.current,
      totalPages: pageInfo.total,
      onPrevious: goToPreviousPage,
      onNext: goToNextPage,
      isFirst: pageInfo.isFirst,
      isLast: pageInfo.isLast,
      onAuthRequired: handleAuthRequired,
      isAuthenticated
    }

    switch (activeSection) {
      case 'cover':
        return <CoverPage {...navigationProps} />
      case 'summary':
        return <ProjectSummary {...navigationProps} />
      case 'company':
        return <CompanyIntroduction {...navigationProps} />
      case 'market':
        return <MarketAnalysis {...navigationProps} />
      case 'product':
        return <ProductService {...navigationProps} />
      case 'business':
        return <BusinessModel {...navigationProps} />
      case 'marketing':
        return <MarketingStrategy {...navigationProps} />
      case 'operation':
        return <OperationPlan {...navigationProps} />
      case 'team':
        return <TeamIntroduction {...navigationProps} />
      case 'financial':
        return <FinancialProjection {...navigationProps} />
      case 'risk':
        return <RiskAnalysis {...navigationProps} />
      case 'appendix':
        return <Appendix {...navigationProps} />
      default:
        return <CoverPage {...navigationProps} />
    }
  }

  const pageInfo = getPageInfo()

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-primary-950 via-secondary-950 to-dark-950 relative overflow-hidden">
      {/* Tech Grid Background */}
      <div className="absolute inset-0 bg-tech-grid bg-tech-grid opacity-20"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <Sidebar
        activeSection={activeSection}
        setActiveSection={navigateToSection}
        isAuthenticated={isAuthenticated}
      />

      <main className="flex-1 lg:ml-64 p-4 lg:p-8 pb-40 overflow-y-auto pt-16 lg:pt-8 relative z-10">
        {/* Page Progress Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-4 right-16 lg:top-4 lg:right-8 z-40 bg-dark-800/90 backdrop-blur-sm border border-accent-500/30 rounded-full px-3 lg:px-4 py-2 shadow-glow"
        >
          <span className="text-white text-xs lg:text-sm font-medium">
            {pageInfo.current} / {pageInfo.total}
          </span>
        </motion.div>

        {/* Scroll to Top Indicator */}
        <AnimatePresence>
          {isScrolling && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-dark-800/95 backdrop-blur-sm border border-accent-500/50 rounded-xl px-6 py-4 shadow-glow"
            >
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-accent-500 border-t-transparent rounded-full"
                />
                <span className="text-white text-sm font-medium">{t('app.navigating')}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{
              duration: 0.4,
              ease: [0.4, 0, 0.2, 1],
              scale: { duration: 0.3 }
            }}
            className="max-w-7xl mx-auto"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="fixed bottom-6 left-0 lg:left-64 right-0 z-40 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
          <div className="bg-dark-800/95 backdrop-blur-xl border border-accent-500/30 rounded-2xl p-3 shadow-2xl">
            <div className="flex items-center space-x-3">
              {/* Previous Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={goToPreviousPage}
                disabled={pageInfo.isFirst}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  pageInfo.isFirst
                    ? 'text-gray-500 cursor-not-allowed opacity-50'
                    : 'text-white hover:bg-accent-500/20 hover:text-accent-300'
                }`}
                title={t('common.previous')}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span className="hidden sm:inline text-sm">{t('common.previous')}</span>
              </motion.button>

              {/* Page Indicator with Numbers */}
              <div className="flex items-center space-x-3 px-4 py-2">
                <div className="text-center">
                  <div className="text-xs text-gray-400 mb-1">{t('app.progress.page')}</div>
                  <div className="text-sm font-bold text-white">
                    {pageInfo.current} / {pageInfo.total}
                  </div>
                </div>

                {/* Progress Dots */}
                <div className="flex space-x-1">
                  {pageOrder.map((_, index) => (
                    <motion.div
                      key={index}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === getCurrentPageIndex()
                          ? 'bg-accent-500 w-6 shadow-glow'
                          : index < getCurrentPageIndex()
                          ? 'bg-accent-600'
                          : 'bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Next Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={goToNextPage}
                disabled={pageInfo.isLast}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  pageInfo.isLast
                    ? 'text-gray-500 cursor-not-allowed opacity-50'
                    : 'text-white hover:bg-accent-500/20 hover:text-accent-300'
                }`}
                title={t('common.next')}
              >
                <span className="hidden sm:inline text-sm">{t('common.next')}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
          </div>
          </motion.div>
        </div>
      </main>

      {/* Floating Action Button - Scroll to Top */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed top-20 right-4 lg:top-24 lg:right-8 z-40"
      >
        <motion.button
          whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(0, 212, 255, 0.6)" }}
          whileTap={{ scale: 0.9 }}
          className="bg-gradient-to-r from-accent-500 to-accent-600 text-white p-2.5 lg:p-3 rounded-full shadow-glow hover:shadow-glow-lg transition-all duration-300 border border-accent-400/30"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title={t('app.backToTop')}
        >
          <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </motion.button>
      </motion.div>

      {/* Password Modal */}
      <PasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  )
}

export default App

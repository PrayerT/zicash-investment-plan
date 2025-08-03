import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const PageHeader = ({ title, subtitle, currentPage, totalPages, onPrevious, onNext, isFirst, isLast }) => {
  const { t } = useTranslation()
  return (
    <div className="mb-8">
      {/* Page Navigation Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        {/* Previous Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPrevious}
          disabled={isFirst}
          className={`flex items-center space-x-1 lg:space-x-2 px-3 lg:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            isFirst
              ? 'text-gray-500 cursor-not-allowed'
              : 'text-white hover:bg-accent-500/20 hover:text-accent-300'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="hidden sm:inline">{t('common.previous')}</span>
        </motion.button>

        {/* Page Indicator */}
        <div className="flex items-center space-x-3">
          <div className="text-center">
            <div className="text-xs text-gray-400 mb-1">{t('app.progress.page')}</div>
            <div className="text-sm font-medium text-white">
              {currentPage} / {totalPages}
            </div>
          </div>
          
          {/* Mini Progress Dots */}
          <div className="flex space-x-1">
            {Array.from({ length: totalPages }, (_, index) => (
              <div
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  index + 1 === currentPage
                    ? 'bg-accent-500 w-4'
                    : index + 1 < currentPage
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
          onClick={onNext}
          disabled={isLast}
          className={`flex items-center space-x-1 lg:space-x-2 px-3 lg:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            isLast
              ? 'text-gray-500 cursor-not-allowed'
              : 'text-white hover:bg-accent-500/20 hover:text-accent-300'
          }`}
        >
          <span className="hidden sm:inline">{t('common.next')}</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </motion.div>

      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-white mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  )
}

export default PageHeader

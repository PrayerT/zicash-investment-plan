import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Lock, Eye, EyeOff, Shield, AlertCircle, CheckCircle } from 'lucide-react'

const PasswordModal = ({ isOpen, onClose, onSuccess }) => {
  const { t } = useTranslation()
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [attempts, setAttempts] = useState(0)

  // 从环境变量读取密码，如果没有设置则使用默认密码
  const CORRECT_PASSWORD = import.meta.env.VITE_ACCESS_PASSWORD || 'demo_password_change_me'
  const MAX_ATTEMPTS = 3

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (attempts >= MAX_ATTEMPTS) {
      setError(t('auth.tooManyAttempts'))
      return
    }

    setIsLoading(true)
    setError('')

    // 模拟验证延迟
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (password === CORRECT_PASSWORD) {
      setIsLoading(false)
      onSuccess()
      // 重置状态
      setPassword('')
      setError('')
      setAttempts(0)
    } else {
      setIsLoading(false)
      setAttempts(prev => prev + 1)
      setError(t('auth.wrongPassword', { attempts: MAX_ATTEMPTS - attempts - 1 }))
      setPassword('')

      if (attempts + 1 >= MAX_ATTEMPTS) {
        setError(t('auth.contactAdmin'))
      }
    }
  }

  const handleClose = () => {
    setPassword('')
    setError('')
    setShowPassword(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="bg-dark-800/95 backdrop-blur-xl border border-accent-500/30 rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-accent-500 to-secondary-500 rounded-full flex items-center justify-center shadow-glow"
              >
                <Shield className="w-8 h-8 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-2">{t('auth.title')}</h2>
              <p className="text-gray-300 text-sm">
                {t('auth.subtitle')}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {t('auth.passwordLabel')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-12 py-3 bg-dark-900/50 border border-accent-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-300"
                    placeholder={t('auth.passwordPlaceholder')}
                    disabled={isLoading || attempts >= MAX_ATTEMPTS}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors"
                    disabled={isLoading}
                    title={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center space-x-2 text-danger-400 bg-danger-500/10 border border-danger-500/20 rounded-lg p-3"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Buttons */}
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 px-4 py-3 bg-dark-700 hover:bg-dark-600 text-gray-300 hover:text-white rounded-lg font-medium transition-all duration-300"
                  disabled={isLoading}
                >
                  {t('common.close')}
                </button>
                <button
                  type="submit"
                  disabled={!password || isLoading || attempts >= MAX_ATTEMPTS}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-accent-500 to-secondary-500 hover:from-accent-600 hover:to-secondary-600 text-white rounded-lg font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>{t('auth.verifying')}</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>{t('auth.verify')}</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Attempts Counter */}
            {attempts > 0 && attempts < MAX_ATTEMPTS && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-center"
              >
                <div className="flex justify-center space-x-1">
                  {Array.from({ length: MAX_ATTEMPTS }, (_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < attempts ? 'bg-danger-500' : 'bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  {t('auth.attemptsInfo', { attempts, max: MAX_ATTEMPTS })}
                </p>
              </motion.div>
            )}

            {/* Security Notice */}
            <div className="mt-6 pt-4 border-t border-accent-500/20">
              <div className="flex items-center space-x-2 text-xs text-gray-400">
                <Shield className="w-3 h-3" />
                <span>{t('auth.protectedInfo')}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PasswordModal

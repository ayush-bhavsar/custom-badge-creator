import { motion } from 'framer-motion';

function ThemeToggle({ isDark, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      className={`relative w-16 h-8 rounded-full transition-colors ${
        isDark ? 'bg-gray-700' : 'bg-gray-300'
      }`}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className={`absolute top-1 w-6 h-6 rounded-full shadow-md flex items-center justify-center ${
          isDark ? 'bg-gray-900' : 'bg-white'
        }`}
        animate={{ left: isDark ? 'calc(100% - 28px)' : '4px' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {isDark ? (
          <span className="text-yellow-300 text-sm">🌙</span>
        ) : (
          <span className="text-yellow-500 text-sm">☀️</span>
        )}
      </motion.div>
    </motion.button>
  );
}

export default ThemeToggle;

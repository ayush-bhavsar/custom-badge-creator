import { motion } from 'framer-motion';

function ThemeToggle({ isDark, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      className={`relative w-20 h-10 rounded-full transition-colors shadow-lg ${
        isDark 
          ? 'bg-gradient-to-r from-indigo-600 to-purple-600' 
          : 'bg-gradient-to-r from-yellow-400 to-orange-400'
      }`}
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        className={`absolute top-1 w-8 h-8 rounded-full shadow-md flex items-center justify-center text-lg ${
          isDark ? 'bg-gray-800' : 'bg-white'
        }`}
        animate={{ left: isDark ? 'calc(100% - 36px)' : '4px' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {isDark ? '🌙' : '☀️'}
      </motion.div>
    </motion.button>
  );
}

export default ThemeToggle;

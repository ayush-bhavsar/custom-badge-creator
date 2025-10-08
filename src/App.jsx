import { useState } from 'react';
import { motion } from 'framer-motion';
import BadgeForm from './components/BadgeForm';
import BadgePreview from './components/BadgePreview';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [isDark, setIsDark] = useState(true);
  const [badgeConfig, setBadgeConfig] = useState({
    label: 'Build',
    value: 'Passing',
    color: '4c1',
    labelColor: '555',
    style: 'flat',
    logo: '',
    logoColor: 'white',
  });

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white' : 'bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900'
    }`}>
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6"
        >
          <div className="text-center md:text-left">
            <h1 className={`text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r ${
              isDark 
                ? 'from-blue-400 via-purple-400 to-pink-400' 
                : 'from-blue-600 via-purple-600 to-pink-600'
            } bg-clip-text text-transparent`}>
              Custom GitHub Badge Creator
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Create personalized badges for your GitHub profile in seconds
            </p>
          </div>
          <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Panel - Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <BadgeForm
              config={badgeConfig}
              onChange={setBadgeConfig}
              isDark={isDark}
            />
          </motion.div>

          {/* Right Panel - Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <BadgePreview config={badgeConfig} isDark={isDark} />
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`mt-16 text-center py-8 border-t ${
            isDark ? 'border-gray-700/50 text-gray-400' : 'border-gray-200 text-gray-600'
          }`}
        >
          <p className="text-sm">
            Made with love using{' '}
            <a
              href="https://shields.io"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-medium ${
                isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
              }`}
            >
              Shields.io
            </a>
            {' • '}
            <a
              href="https://simpleicons.org"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-medium ${
                isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
              }`}
            >
              Simple Icons
            </a>
          </p>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;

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
      isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Custom GitHub Badge Creator
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Create personalized badges for your GitHub profile in seconds
            </p>
          </div>
          <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
      </div>
    </div>
  );
}

export default App;

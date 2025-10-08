import { motion } from 'framer-motion';

const presets = [
  { label: 'Build', value: 'Passing', color: '4c1', style: 'flat' },
  { label: 'Version', value: 'v1.0.0', color: 'blue', style: 'flat' },
  { label: 'License', value: 'MIT', color: 'green', style: 'flat' },
  { label: 'NPM', value: 'v8.0.0', color: 'cb3837', style: 'flat', logo: 'npm' },
  { label: 'Tests', value: 'Passing', color: 'success', style: 'flat' },
  { label: 'Coverage', value: '95%', color: 'brightgreen', style: 'flat' },
];

const styles = ['flat', 'flat-square', 'plastic', 'for-the-badge', 'social'];

const popularLogos = [
  'github', 'npm', 'react', 'vue', 'angular', 'typescript', 'javascript',
  'python', 'docker', 'kubernetes', 'aws', 'azure', 'node.js', 'jest',
  'playwright', 'vite', 'webpack', 'tailwindcss', 'firebase', 'mongodb'
];

function BadgeForm({ config, onChange, isDark }) {
  const handleChange = (field, value) => {
    onChange({ ...config, [field]: value });
  };

  const applyPreset = (preset) => {
    onChange({ ...config, ...preset });
  };

  return (
    <motion.div
      className={`p-8 rounded-2xl shadow-2xl backdrop-blur-sm border ${
        isDark 
          ? 'bg-gray-800/50 border-gray-700/50' 
          : 'bg-white/80 border-gray-200'
      }`}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      <h2 className={`text-2xl font-semibold mb-6 ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        Badge Configuration
      </h2>

      {/* Presets */}
      <div className="mb-6">
        <label className={`block text-sm font-medium mb-3 ${
          isDark ? 'text-gray-200' : 'text-gray-700'
        }`}>
          Quick Presets
        </label>
        <div className="flex flex-wrap gap-2">
          {presets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => applyPreset(preset)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all transform hover:scale-105 ${
                isDark
                  ? 'bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white'
                  : 'bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-800'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Label Input */}
      <div className="mb-4">
        <label className={`block text-sm font-medium mb-2 ${
          isDark ? 'text-gray-200' : 'text-gray-700'
        }`}>
          Label Text
        </label>
        <input
          type="text"
          value={config.label}
          onChange={(e) => handleChange('label', e.target.value)}
          placeholder="e.g., Build, Version"
          className={`w-full px-4 py-2.5 rounded-lg border transition-all ${
            isDark
              ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400 focus:bg-gray-700'
              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-gray-50'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        />
      </div>

      {/* Value Input */}
      <div className="mb-4">
        <label className={`block text-sm font-medium mb-2 ${
          isDark ? 'text-gray-200' : 'text-gray-700'
        }`}>
          Value Text
        </label>
        <input
          type="text"
          value={config.value}
          onChange={(e) => handleChange('value', e.target.value)}
          placeholder="e.g., Passing, v1.0.0"
          className={`w-full px-4 py-2.5 rounded-lg border transition-all ${
            isDark
              ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400 focus:bg-gray-700'
              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-gray-50'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        />
      </div>

      {/* Colors Row */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className={`block text-sm font-medium mb-2 ${
            isDark ? 'text-gray-200' : 'text-gray-700'
          }`}>
            Badge Color
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={config.color}
              onChange={(e) => handleChange('color', e.target.value)}
              placeholder="4c1 or blue"
              className={`flex-1 px-4 py-2.5 rounded-lg border transition-all ${
                isDark
                  ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400 focus:bg-gray-700'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-gray-50'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            />
            <input
              type="color"
              value={`#${config.color.replace('#', '')}`}
              onChange={(e) => handleChange('color', e.target.value.slice(1))}
              className="w-12 h-[42px] rounded-lg cursor-pointer border-2 border-gray-300"
            />
          </div>
        </div>
        <div>
          <label className={`block text-sm font-medium mb-2 ${
            isDark ? 'text-gray-200' : 'text-gray-700'
          }`}>
            Label Color
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={config.labelColor}
              onChange={(e) => handleChange('labelColor', e.target.value)}
              placeholder="555"
              className={`flex-1 px-4 py-2.5 rounded-lg border transition-all ${
                isDark
                  ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400 focus:bg-gray-700'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-gray-50'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            />
            <input
              type="color"
              value={`#${config.labelColor.replace('#', '')}`}
              onChange={(e) => handleChange('labelColor', e.target.value.slice(1))}
              className="w-12 h-[42px] rounded-lg cursor-pointer border-2 border-gray-300"
            />
          </div>
        </div>
      </div>

      {/* Style Select */}
      <div className="mb-4">
        <label className={`block text-sm font-medium mb-2 ${
          isDark ? 'text-gray-200' : 'text-gray-700'
        }`}>
          Badge Style
        </label>
        <select
          value={config.style}
          onChange={(e) => handleChange('style', e.target.value)}
          className={`w-full px-4 py-2.5 rounded-lg border transition-all ${
            isDark
              ? 'bg-gray-700/50 border-gray-600 text-white focus:border-blue-400 focus:bg-gray-700'
              : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:bg-gray-50'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        >
          {styles.map((style) => (
            <option key={style} value={style}>
              {style}
            </option>
          ))}
        </select>
      </div>

      {/* Logo/Icon */}
      <div className="mb-4">
        <label className={`block text-sm font-medium mb-2 ${
          isDark ? 'text-gray-200' : 'text-gray-700'
        }`}>
          Logo (Simple Icons slug)
        </label>
        <input
          type="text"
          value={config.logo}
          onChange={(e) => handleChange('logo', e.target.value)}
          placeholder="e.g., github, npm, react"
          className={`w-full px-4 py-2.5 rounded-lg border transition-all ${
            isDark
              ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400 focus:bg-gray-700'
              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-gray-50'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        />
        <div className="mt-2 flex flex-wrap gap-1">
          {popularLogos.map((logo) => (
            <button
              key={logo}
              onClick={() => handleChange('logo', logo)}
              className={`px-2 py-1 text-xs rounded transition-all transform hover:scale-105 ${
                isDark
                  ? 'bg-gray-700 hover:bg-gray-600 text-gray-200'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {logo}
            </button>
          ))}
        </div>
      </div>

      {/* Logo Color */}
      <div className="mb-4">
        <label className={`block text-sm font-medium mb-2 ${
          isDark ? 'text-gray-200' : 'text-gray-700'
        }`}>
          Logo Color
        </label>
        <input
          type="text"
          value={config.logoColor}
          onChange={(e) => handleChange('logoColor', e.target.value)}
          placeholder="white"
          className={`w-full px-4 py-2.5 rounded-lg border transition-all ${
            isDark
              ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400 focus:bg-gray-700'
              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-gray-50'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        />
      </div>
    </motion.div>
  );
}

export default BadgeForm;

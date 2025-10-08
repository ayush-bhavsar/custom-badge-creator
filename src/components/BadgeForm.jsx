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
      className={`p-6 rounded-lg shadow-xl ${
        isDark ? 'bg-gray-800' : 'bg-white'
      }`}
    >
      <h2 className="text-2xl font-semibold mb-6">Badge Configuration</h2>

      {/* Presets */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-3">Quick Presets</label>
        <div className="flex flex-wrap gap-2">
          {presets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => applyPreset(preset)}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-all ${
                isDark
                  ? 'bg-gray-700 hover:bg-gray-600'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Label Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Label Text</label>
        <input
          type="text"
          value={config.label}
          onChange={(e) => handleChange('label', e.target.value)}
          placeholder="e.g., Build, Version"
          className={`w-full px-4 py-2 rounded-lg border transition-colors ${
            isDark
              ? 'bg-gray-700 border-gray-600 focus:border-blue-500'
              : 'bg-white border-gray-300 focus:border-blue-500'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        />
      </div>

      {/* Value Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Value Text</label>
        <input
          type="text"
          value={config.value}
          onChange={(e) => handleChange('value', e.target.value)}
          placeholder="e.g., Passing, v1.0.0"
          className={`w-full px-4 py-2 rounded-lg border transition-colors ${
            isDark
              ? 'bg-gray-700 border-gray-600 focus:border-blue-500'
              : 'bg-white border-gray-300 focus:border-blue-500'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        />
      </div>

      {/* Colors Row */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">Badge Color</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={config.color}
              onChange={(e) => handleChange('color', e.target.value)}
              placeholder="4c1 or blue"
              className={`flex-1 px-4 py-2 rounded-lg border transition-colors ${
                isDark
                  ? 'bg-gray-700 border-gray-600 focus:border-blue-500'
                  : 'bg-white border-gray-300 focus:border-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            />
            <input
              type="color"
              value={`#${config.color.replace('#', '')}`}
              onChange={(e) => handleChange('color', e.target.value.slice(1))}
              className="w-12 h-10 rounded cursor-pointer"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Label Color</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={config.labelColor}
              onChange={(e) => handleChange('labelColor', e.target.value)}
              placeholder="555"
              className={`flex-1 px-4 py-2 rounded-lg border transition-colors ${
                isDark
                  ? 'bg-gray-700 border-gray-600 focus:border-blue-500'
                  : 'bg-white border-gray-300 focus:border-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            />
            <input
              type="color"
              value={`#${config.labelColor.replace('#', '')}`}
              onChange={(e) => handleChange('labelColor', e.target.value.slice(1))}
              className="w-12 h-10 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Style Select */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Badge Style</label>
        <select
          value={config.style}
          onChange={(e) => handleChange('style', e.target.value)}
          className={`w-full px-4 py-2 rounded-lg border transition-colors ${
            isDark
              ? 'bg-gray-700 border-gray-600 focus:border-blue-500'
              : 'bg-white border-gray-300 focus:border-blue-500'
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
        <label className="block text-sm font-medium mb-2">
          Logo (Simple Icons slug)
        </label>
        <input
          type="text"
          value={config.logo}
          onChange={(e) => handleChange('logo', e.target.value)}
          placeholder="e.g., github, npm, react"
          className={`w-full px-4 py-2 rounded-lg border transition-colors ${
            isDark
              ? 'bg-gray-700 border-gray-600 focus:border-blue-500'
              : 'bg-white border-gray-300 focus:border-blue-500'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        />
        <div className="mt-2 flex flex-wrap gap-1">
          {popularLogos.map((logo) => (
            <button
              key={logo}
              onClick={() => handleChange('logo', logo)}
              className={`px-2 py-1 text-xs rounded transition-all ${
                isDark
                  ? 'bg-gray-700 hover:bg-gray-600'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {logo}
            </button>
          ))}
        </div>
      </div>

      {/* Logo Color */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Logo Color</label>
        <input
          type="text"
          value={config.logoColor}
          onChange={(e) => handleChange('logoColor', e.target.value)}
          placeholder="white"
          className={`w-full px-4 py-2 rounded-lg border transition-colors ${
            isDark
              ? 'bg-gray-700 border-gray-600 focus:border-blue-500'
              : 'bg-white border-gray-300 focus:border-blue-500'
          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
        />
      </div>
    </motion.div>
  );
}

export default BadgeForm;

import { useState } from 'react';
import { motion } from 'framer-motion';

function BadgePreview({ config, isDark }) {
  const [copied, setCopied] = useState(false);

  // Generate badge URL
  const generateBadgeUrl = () => {
    const { label, value, color, labelColor, style, logo, logoColor } = config;
    let url = `https://img.shields.io/badge/${encodeURIComponent(label)}-${encodeURIComponent(value)}-${color}`;
    
    const params = new URLSearchParams();
    if (style && style !== 'flat') params.append('style', style);
    if (labelColor && labelColor !== '555') params.append('labelColor', labelColor);
    if (logo) params.append('logo', logo);
    if (logoColor && logoColor !== 'white') params.append('logoColor', logoColor);
    
    const queryString = params.toString();
    return queryString ? `${url}?${queryString}` : url;
  };

  const badgeUrl = generateBadgeUrl();

  // Generate Markdown
  const markdownCode = `![${config.label}](${badgeUrl})`;

  // Generate HTML
  const htmlCode = `<img src="${badgeUrl}" alt="${config.label}" />`;

  // Copy to clipboard
  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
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
        Live Preview
      </h2>

      {/* Badge Preview */}
      <div className={`p-10 rounded-xl mb-8 flex items-center justify-center min-h-[140px] border ${
        isDark 
          ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700' 
          : 'bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200'
      }`}>
        <motion.img
          key={badgeUrl}
          src={badgeUrl}
          alt="Badge Preview"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="max-w-full drop-shadow-lg"
        />
      </div>

      {/* Badge URL */}
      <div className="mb-8">
        <label className={`block text-sm font-medium mb-3 ${
          isDark ? 'text-gray-200' : 'text-gray-700'
        }`}>
          Badge URL
        </label>
        <div className="flex gap-3">
          <input
            type="text"
            value={badgeUrl}
            readOnly
            className={`flex-1 px-4 py-3 rounded-lg border font-mono text-sm ${
              isDark
                ? 'bg-gray-700/50 border-gray-600 text-gray-200'
                : 'bg-gray-50 border-gray-300 text-gray-700'
            }`}
          />
          <button
            onClick={() => copyToClipboard(badgeUrl, 'url')}
            className={`px-5 py-3 rounded-lg font-medium transition-all transform hover:scale-105 whitespace-nowrap ${
              copied === 'url'
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                : isDark
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white'
                : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
            }`}
          >
            {copied === 'url' ? '✓ Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Markdown Code */}
      <div className="mb-8">
        <label className={`block text-sm font-medium mb-3 ${
          isDark ? 'text-gray-200' : 'text-gray-700'
        }`}>
          Markdown
        </label>
        <div className="flex gap-3">
          <div
            className={`flex-1 px-4 py-3 rounded-lg border font-mono text-sm overflow-x-auto ${
              isDark
                ? 'bg-gray-700/50 border-gray-600 text-gray-200'
                : 'bg-gray-50 border-gray-300 text-gray-700'
            }`}
          >
            {markdownCode}
          </div>
          <button
            onClick={() => copyToClipboard(markdownCode, 'markdown')}
            className={`px-5 py-3 rounded-lg font-medium transition-all transform hover:scale-105 ${
              copied === 'markdown'
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                : isDark
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white'
                : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
            }`}
          >
            {copied === 'markdown' ? '✓' : 'Copy'}
          </button>
        </div>
      </div>

      {/* HTML Code */}
      <div className="mb-10">
        <label className={`block text-sm font-medium mb-3 ${
          isDark ? 'text-gray-200' : 'text-gray-700'
        }`}>
          HTML
        </label>
        <div className="flex gap-3">
          <div
            className={`flex-1 px-4 py-3 rounded-lg border font-mono text-sm overflow-x-auto ${
              isDark
                ? 'bg-gray-700/50 border-gray-600 text-gray-200'
                : 'bg-gray-50 border-gray-300 text-gray-700'
            }`}
          >
            {htmlCode}
          </div>
          <button
            onClick={() => copyToClipboard(htmlCode, 'html')}
            className={`px-5 py-3 rounded-lg font-medium transition-all transform hover:scale-105 ${
              copied === 'html'
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                : isDark
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white'
                : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
            }`}
          >
            {copied === 'html' ? '✓' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Usage Tips */}
      <div className={`mt-6 p-4 rounded-xl border ${
        isDark 
          ? 'bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-800/30' 
          : 'bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200'
      }`}>
        <h3 className={`font-semibold mb-2 ${
          isDark ? 'text-blue-300' : 'text-blue-900'
        }`}>
          Quick Tips
        </h3>
        <ul className={`text-sm space-y-1 ${
          isDark ? 'text-gray-300' : 'text-gray-700'
        }`}>
          <li>• Use the Markdown code in your README.md files</li>
          <li>• Named colors: red, blue, green, yellow, orange, etc.</li>
          <li>• Hex colors: Remove the # symbol (e.g., ff6b6b)</li>
          <li>• Find more logos at <a href="https://simpleicons.org" target="_blank" rel="noopener noreferrer" className={`underline ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}>simpleicons.org</a></li>
        </ul>
      </div>
    </motion.div>
  );
}

export default BadgePreview;

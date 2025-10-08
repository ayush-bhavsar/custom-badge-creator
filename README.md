# Custom GitHub Badge Creator 🎨

![Build](https://img.shields.io/badge/Build-Passing-4c1?style=flat)
![Version](https://img.shields.io/badge/Version-v1.0.0-blue?style=flat)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

A modern, interactive web application that allows developers to easily create personalized badges for their GitHub profiles and README files. Built with React, Tailwind CSS, and Framer Motion for smooth animations.

## ✨ Features

- **🎨 Intuitive Form Interface**: Easy-to-use controls for customizing every aspect of your badge
- **👁️ Live Preview**: See your badge update in real-time as you make changes
- **🎯 Quick Presets**: Start with pre-configured badge styles for common use cases
- **🎨 Custom Colors**: Choose from named colors or use hex codes with color pickers
- **🔤 Multiple Styles**: Support for flat, flat-square, plastic, for-the-badge, and social styles
- **🖼️ Logo Support**: Add icons from Simple Icons library (github, npm, react, etc.)
- **📋 One-Click Copy**: Copy Markdown, HTML, or URL with a single click
- **🌓 Dark/Light Theme**: Toggle between dark and light modes
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/custom-badge-creator.git
cd custom-badge-creator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`


## 🎯 Usage

1. **Enter Badge Text**: Add your label (e.g., "Build", "Version") and value (e.g., "Passing", "v1.0.0")
2. **Choose Colors**: Select background and label colors using the color picker or enter hex/named colors
3. **Select Style**: Pick from various badge styles (flat, flat-square, plastic, etc.)
4. **Add Logo** (Optional): Enter a Simple Icons slug (e.g., "github", "npm", "react")
5. **Preview**: See your badge update in real-time
6. **Copy Code**: Click the copy button to get Markdown, HTML, or URL code
7. **Use in GitHub**: Paste the code into your README.md file

## 💻 Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Shields.io API** - Badge generation service

## 🎨 Badge Customization Options

### Colors
- **Named Colors**: red, blue, green, yellow, orange, brightgreen, success, important, critical
- **Hex Colors**: Enter without the # symbol (e.g., ff6b6b, 4c1)

### Styles
- `flat` - Default flat style
- `flat-square` - Flat with squared corners
- `plastic` - Plastic style with gradient
- `for-the-badge` - Large rectangular badges
- `social` - Social media style

### Logos
Find logos at [Simple Icons](https://simpleicons.org). Popular options include:
- `github`, `npm`, `react`, `vue`, `angular`
- `typescript`, `javascript`, `python`, `docker`
- `jest`, `playwright`, `vite`, `webpack`
- `tailwindcss`, `firebase`, `mongodb`

## 📝 Example Badges

```markdown
![Build](https://img.shields.io/badge/Build-Passing-4c1?style=flat)
![Version](https://img.shields.io/badge/Version-v1.0.0-blue?style=flat&logo=github)
![NPM](https://img.shields.io/badge/NPM-v8.0.0-cb3837?style=flat&logo=npm)
![Tests](https://img.shields.io/badge/Tests-Passing-success?style=flat)
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Shields.io](https://shields.io) for the badge generation API
- [Simple Icons](https://simpleicons.org) for the logo library
- [Tailwind CSS](https://tailwindcss.com) for the styling framework
- [Framer Motion](https://www.framer.com/motion/) for animations

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

Made with ❤️ by developers, for developers

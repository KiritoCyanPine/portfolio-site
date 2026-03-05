# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features GitHub integration, dynamic project showcase, and comprehensive work experience display.

## 🚀 Live Demo

Visit the live site: [https://kiritocyanpine.github.io/portfolio](https://kiritocyanpine.github.io/portfolio)

## ✨ Features

- **Responsive Design**: Mobile-first approach with smooth animations
- **GitHub Integration**: Dynamically fetches and displays repositories
- **Skills Showcase**: Comprehensive technical skills organized by category
- **Work Experience**: Detailed timeline with measurable achievements
- **Contact Section**: Easy ways to connect via email, LinkedIn, and GitHub
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **Performance Optimized**: Static site generation for fast loading
- **SEO Friendly**: Proper meta tags and OpenGraph integration

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: GitHub Pages
- **CI/CD**: GitHub Actions

## 📋 Prerequisites

- Node.js 20.x or higher
- npm or yarn

## 🏁 Getting Started

### 1. Clone the repository

\`\`\`bash
git clone https://github.com/KiritoCyanPine/portfolio.git
cd portfolio/portfolio-site
\`\`\`

### 2. Install dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Run the development server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000/portfolio](http://localhost:3000/portfolio) in your browser.

### 4. Build for production

\`\`\`bash
npm run build
\`\`\`

The static files will be generated in the \`out\` directory.

## 📁 Project Structure

\`\`\`
portfolio-site/
├── app/
│ ├── components/
│ │ ├── Contact.tsx # Contact section with social links
│ │ ├── Experience.tsx # Work experience timeline
│ │ ├── Footer.tsx # Footer with copyright and links
│ │ ├── GitHubProjects.tsx # GitHub repo integration
│ │ ├── Hero.tsx # Landing section
│ │ ├── Navigation.tsx # Top navigation bar
│ │ └── Skills.tsx # Technical skills showcase
│ ├── globals.css # Global styles and Tailwind imports
│ ├── layout.tsx # Root layout with metadata
│ └── page.tsx # Home page composition
├── .github/
│ └── workflows/
│ └── deploy.yml # GitHub Actions deployment
├── next.config.js # Next.js configuration
├── tailwind.config.ts # Tailwind CSS configuration
└── package.json # Project dependencies
\`\`\`

## 🎨 Customization

### Update Personal Information

1. **Contact Details**: Edit [app/components/Contact.tsx](app/components/Contact.tsx)
   - Update email address
   - Verify LinkedIn and GitHub URLs

2. **Work Experience**: Edit [app/components/Experience.tsx](app/components/Experience.tsx)
   - Add/remove companies
   - Update achievements and metrics

3. **Skills**: Edit [app/components/Skills.tsx](app/components/Skills.tsx)
   - Add new skill categories
   - Update skill lists

4. **Featured Projects**: Edit [app/components/GitHubProjects.tsx](app/components/GitHubProjects.tsx)
   - Update local project descriptions
   - Modify GitHub username if needed

### Change Styling

- Modify colors in [tailwind.config.ts](tailwind.config.ts)
- Update global styles in [app/globals.css](app/globals.css)
- Adjust component-specific styles in individual component files

## 🚀 Deployment

### GitHub Pages (Automatic)

1. Push your code to the \`main\` branch
2. GitHub Actions will automatically build and deploy
3. Enable GitHub Pages in repository settings:
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: \`gh-pages\` / root

### Manual Deployment

\`\`\`bash

# Build the project

npm run build

# The 'out' directory contains static files

# Deploy these files to any static hosting service

\`\`\`

## 📝 Environment Variables

No environment variables are required for basic functionality. For enhanced GitHub API access:

- Create a \`.env.local\` file (optional)
- Add: \`GITHUB_TOKEN=your_personal_access_token\`
- Update GitHub API calls to use the token

## 🤝 Contributing

This is a personal portfolio, but suggestions are welcome!

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 📧 Contact

Debasish Nandi

- LinkedIn: [linkedin.com/in/debasish-nandi](https://www.linkedin.com/in/debasish-nandi/)
- GitHub: [github.com/KiritoCyanPine](https://github.com/KiritoCyanPine)

---

**Built with ❤️ using Next.js and Tailwind CSS**

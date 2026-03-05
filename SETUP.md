# Portfolio Site - Setup Instructions

## Quick Start

This portfolio site is ready to deploy! Follow these steps:

### 1. Update Personal Information

Before deploying, update these files with your actual information:

**Contact.tsx** - Replace placeholder email:

- Current: `mailtodebasishnandi@gmail.com`
- Update with your real email address

**All links are already configured** for:

- GitHub: https://github.com/KiritoCyanPine
- LinkedIn: https://www.linkedin.com/in/debasish-nandi/

### 2. Install Dependencies

\`\`\`bash
cd portfolio-site
npm install
\`\`\`

### 3. Test Locally

\`\`\`bash
npm run dev
\`\`\`

Visit: http://localhost:3000/portfolio

### 4. Build for Production

\`\`\`bash
npm run build
\`\`\`

This creates a static export in the \`out\` folder.

### 5. Deploy to GitHub

#### Option A: Push to GitHub (Automatic Deployment)

1. Create a new repository named "portfolio" on GitHub
2. Initialize git and push:

\`\`\`bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/KiritoCyanPine/portfolio.git
git push -u origin main
\`\`\`

3. Enable GitHub Pages:
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: Select \`gh-pages\` and \`/ (root)\`
   - Save

4. GitHub Actions will automatically build and deploy
5. Your site will be live at: https://kiritocyanpine.github.io/portfolio

#### Option B: Manual Deployment

If you prefer manual deployment:

\`\`\`bash
npm run build

# Upload the 'out' folder to any static hosting service

\`\`\`

## Important Configuration Notes

### GitHub Pages Settings

The site is configured with:

- Base path: \`/portfolio\`
- Static export enabled
- Image optimization disabled (required for static export)

If you want to use a custom domain or different repository name:

1. Update [next.config.js](next.config.js):
   - For custom domain: Remove or set \`basePath: ''\`
   - For different repo name: Update \`basePath: '/your-repo-name'\`

2. Update navigation links in components if needed

### GitHub API Rate Limits

The GitHub Projects component fetches your repositories from the GitHub API.

**Rate Limits:**

- Unauthenticated: 60 requests/hour
- With token: 5,000 requests/hour

For production, consider adding a GitHub token:

1. Create a Personal Access Token (classic) with \`public_repo\` scope
2. Create \`.env.local\`:
   \`\`\`
   NEXT_PUBLIC_GITHUB_TOKEN=your_token_here
   \`\`\`
3. Update GitHubProjects.tsx to use the token in fetch headers

## Troubleshooting

### Port 3000 already in use

\`\`\`bash
npm run dev -- -p 3001
\`\`\`

### Build fails

- Ensure Node.js version is 20.x or higher: \`node --version\`
- Clear cache: \`rm -rf .next node_modules && npm install\`

### GitHub Actions deployment fails

- Check that GitHub Pages is enabled in repository settings
- Verify the workflow has write permissions for pages
- Check the Actions tab for detailed error logs

### Styles not loading

- Ensure you're accessing the site at the correct path (with \`/portfolio\` base path)
- Clear browser cache

## Next Steps

1. **Add your actual email** in Contact.tsx
2. **Replace the placeholder avatar** (currently shows "DN" initials)
   - Add an image to \`public/\` folder
   - Update Hero.tsx to use the image
3. **Review and customize content** in all components
4. **Add a custom domain** (optional):
   - Add CNAME file to \`public/\` folder
   - Configure DNS settings
5. **Set up analytics** (optional):
   - Add Google Analytics
   - Add Vercel Analytics
   - Add Plausible or similar

## Support

For issues or questions:

- Check the main [README.md](README.md)
- Review Next.js documentation: https://nextjs.org/docs
- Check Tailwind CSS docs: https://tailwindcss.com/docs

---

**You're ready to launch! 🚀**

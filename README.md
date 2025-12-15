# 🧮 Unit Converter

> A powerful, mobile-first unit conversion web app with 30+ categories

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-cyan)](LICENSE)

[![License](https://img.shields.io/badge/Akriti-ByteBrigade-red)](ByteBrigade)

## ✨ Features

- 🔢 **30+ Categories** - Length, temperature, weight, data, and more
- 🎨 **Dark/Light Theme** - Beautiful UI for any time of day
- 📱 **Mobile-First** - Optimized for all devices (320px to 4K)
- 🔧 **Custom Conversions** - Create your own conversion factors
- 📊 **History Tracking** - Never lose track of your conversions
- ⚡ **Lightning Fast** - Instant calculations with zero lag
- 🔒 **Privacy First** - All data stored locally

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build
```

Visit `http://localhost:3000` to see your app!

## 📖 Documentation

- **[Complete Documentation](DOCUMENTATION.md)** - Full guide for users and developers
- **[API Reference](DOCUMENTATION.md#api-reference)** - Function signatures and usage
- **[Contributing Guide](DOCUMENTATION.md#contributing)** - How to contribute

## 🎯 Use Cases

- Convert units for engineering calculations
- Quick cooking measurement conversions
- Data storage and bandwidth calculations
- International unit conversions
- Educational purposes
- Custom industry-specific conversions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide Icons
- **Theme**: next-themes

## 📂 Project Structure

```
├── app/              # Next.js app directory
├── components/       # React components
├── lib/              # Business logic & utilities
├── hooks/            # Custom React hooks
└── public/           # Static assets
```

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](DOCUMENTATION.md#contributing) first.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💬 Support

- 🐛 [Report a Bug](https://github.com/yourusername/unit-converter/issues)
- 💡 [Request a Feature](https://github.com/yourusername/unit-converter/issues)
- 📧 Email: your-email@example.com

## 🌟 Show Your Support

Give a ⭐️ if this project helped you!

---

**Made with ❤️ by [Your Name](https://github.com/yourusername)**
"""

# 2. CONTRIBUTING.md
contributing = """# Contributing to Unit Converter

First off, thank you for considering contributing to Unit Converter! 🎉

## 🤔 How Can I Contribute?

### Reporting Bugs 🐛

Before creating bug reports, please check existing issues. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the behavior
- **Expected vs actual behavior**
- **Screenshots** if applicable
- **Environment details** (browser, OS, device)
- **Console errors** if any

**Bug Report Template:**

```markdown
**Description:**
A clear description of the bug.

**Steps to Reproduce:**
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**Expected Behavior:**
What you expected to happen.

**Actual Behavior:**
What actually happened.

**Environment:**
- Browser: Chrome 120
- OS: Windows 11
- Device: Desktop

**Screenshots:**
Add screenshots here

**Console Errors:**
Paste any console errors here
```

### Suggesting Features 💡

Feature requests are welcome! Please include:

- **Clear use case** - Why is this needed?
- **Expected behavior** - What should happen?
- **Alternative solutions** - Other ways to solve this
- **Additional context** - Screenshots, mockups, etc.

### Pull Requests 🔧

1. **Fork the repo** and create your branch from `main`
2. **Follow the code style** (we use TypeScript + ESLint)
3. **Write meaningful commits** (use conventional commits)
4. **Update documentation** if needed
5. **Test your changes** thoroughly
6. **Open a PR** with a clear title and description

**PR Checklist:**

- [ ] Code follows project style guidelines
- [ ] Self-reviewed my own code
- [ ] Commented complex code sections
- [ ] Updated documentation
- [ ] No new warnings or errors
- [ ] Tested on mobile and desktop
- [ ] Tested in light and dark themes

## 📝 Code Style

### TypeScript

```typescript
// ✅ Good - Use explicit types
function convertUnits(value: number, from: Unit, to: Unit): number {
  return (value * from.ratio) / to.ratio
}

// ❌ Bad - Avoid 'any'
function convertUnits(value: any, from: any, to: any) {
  return (value * from.ratio) / to.ratio
}
```

### React Components

```typescript
// ✅ Good - Functional components with TypeScript
interface ButtonProps {
  onClick: () => void
  children: React.ReactNode
}

export function Button({ onClick, children }: ButtonProps) {
  return <button onClick={onClick}>{children}</button>
}

// ❌ Bad - No types
export function Button({ onClick, children }) {
  return <button onClick={onClick}>{children}</button>
}
```

### Tailwind CSS

```tsx
// ✅ Good - Mobile-first, organized classes
<div className="
  p-4 sm:p-6 lg:p-8
  grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3
  gap-4
">

// ❌ Bad - Unorganized, desktop-first
<div className="p-8 lg:p-6 sm:p-4 gap-4 xl:grid-cols-3 md:grid-cols-2 grid-cols-1 grid">
```

### Git Commits

Use [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Features
git commit -m "feat: add currency conversion category"

# Bug fixes
git commit -m "fix: correct temperature conversion formula"

# Documentation
git commit -m "docs: update API reference"

# Refactoring
git commit -m "refactor: optimize conversion calculations"

# Styling
git commit -m "style: improve mobile layout spacing"

# Tests
git commit -m "test: add unit tests for converters"
```

## 🏗️ Development Setup

1. **Clone your fork:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/unit-converter
   cd unit-converter
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Create a branch:**
   ```bash
   git checkout -b feature/my-new-feature
   ```

4. **Start development server:**
   ```bash
   pnpm dev
   ```

5. **Make your changes and commit:**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

6. **Push to your fork:**
   ```bash
   git push origin feature/my-new-feature
   ```

7. **Open a Pull Request** on GitHub

## 🧪 Testing

Before submitting, test your changes:

### Manual Testing Checklist

- [ ] Works on mobile (< 768px)
- [ ] Works on tablet (768px - 1024px)
- [ ] Works on desktop (> 1024px)
- [ ] Light theme looks good
- [ ] Dark theme looks good
- [ ] No console errors
- [ ] Smooth animations/transitions
- [ ] Keyboard navigation works
- [ ] Touch targets are 44px+ on mobile

### Browser Testing

Test in at least two of:
- Chrome/Edge
- Firefox
- Safari
- Mobile browser

## 🎨 Adding New Features

### Adding a Conversion Category

1. **Define units** in `lib/converters.ts`:

```typescript
export const CONVERTERS = {
  // ... existing
  myCategory: {
    name: "My Category",
    description: "Convert my units",
    units: {
      unit1: { name: "Unit 1", symbol: "U1", ratio: 1 },
      unit2: { name: "Unit 2", symbol: "U2", ratio: 2 }
    }
  }
}
```

2. **Add to ALL_CONVERTERS**:

```typescript
export const ALL_CONVERTERS = [
  // ... existing
  { key: "mycategory", category: CONVERTERS.myCategory }
]
```

3. **Add to category groups** in `components/category-filter.tsx`:

```typescript
const CATEGORY_GROUPS = {
  // ... existing
  "My Group": ["mycategory"]
}
```

4. **Test thoroughly!**

### Adding UI Components

1. Use shadcn/ui when possible:
   ```bash
   pnpm dlx shadcn-ui@latest add button
   ```

2. Follow existing component patterns
3. Make it mobile-responsive
4. Support dark/light themes

## 📋 Component Guidelines

### Responsive Design

Always use mobile-first approach:

```tsx
// ✅ Good
<div className="text-sm sm:text-base lg:text-lg">

// ❌ Bad
<div className="lg:text-lg sm:text-base text-sm">
```

### Accessibility

- Use semantic HTML
- Add ARIA labels to icon-only buttons
- Ensure keyboard navigation
- Maintain color contrast (WCAG AA minimum)

```tsx
// ✅ Good
<button aria-label="Delete conversion">
  <Trash2 className="h-4 w-4" />
</button>

// ❌ Bad
<div onClick={handleDelete}>
  <Trash2 />
</div>
```

### Performance

- Use `useMemo` for expensive calculations
- Use `useCallback` for event handlers
- Avoid inline object/array creation in render

```tsx
// ✅ Good
const memoizedValue = useMemo(() => expensiveCalc(), [deps])
const handleClick = useCallback(() => { ... }, [deps])

// ❌ Bad
const value = expensiveCalc() // Runs every render
const handleClick = () => { ... } // New function every render
```

## ❓ Questions?

Don't hesitate to ask questions by:
- Opening a GitHub Discussion
- Commenting on existing issues
- Reaching out via email

## 🙏 Thank You!

Every contribution, no matter how small, is valuable and appreciated!

---

**Happy coding! 🚀**
"""

# 3. DEPLOYMENT.md
deployment = """# Deployment Guide

This guide covers deploying your Unit Converter app to various platforms.

## Table of Contents

1. [Vercel (Recommended)](#vercel-recommended)
2. [Netlify](#netlify)
3. [Docker](#docker)
4. [Self-Hosted (VPS)](#self-hosted-vps)
5. [Environment Variables](#environment-variables)
6. [Custom Domain](#custom-domain)

---

## Vercel (Recommended)

Vercel is the easiest way to deploy Next.js apps.

### Option 1: GitHub Integration (Recommended)

1. **Push to GitHub:**
   ```bash
   git push origin main
   ```

2. **Visit [vercel.com](https://vercel.com)**

3. **Click "Import Project"**

4. **Select your repository**

5. **Configure:**
   - Framework Preset: Next.js
   - Build Command: `pnpm build`
   - Output Directory: `.next`
   - Install Command: `pnpm install`

6. **Deploy!** 🚀

### Option 2: CLI Deployment

```bash
# Install Vercel CLI
pnpm add -g vercel

# Login
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Vercel Configuration

Create `vercel.json`:

```json
{
  "buildCommand": "pnpm build",
  "devCommand": "pnpm dev",
  "installCommand": "pnpm install",
  "framework": "nextjs",
  "regions": ["iad1"],
  "env": {
    "NEXT_PUBLIC_APP_URL": "https://your-app.vercel.app"
  }
}
```

---

## Netlify

### Deploy via Git

1. **Push to GitHub**

2. **Visit [netlify.com](https://netlify.com)**

3. **Click "New site from Git"**

4. **Configure:**
   - Build command: `pnpm build`
   - Publish directory: `.next`
   - Node version: 18

5. **Create `netlify.toml`:**

```toml
[build]
  command = "pnpm build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "18"
  NPM_FLAGS = "--version"
  PNPM_FLAGS = "--shamefully-hoist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

6. **Deploy!**

### Netlify CLI

```bash
# Install Netlify CLI
pnpm add -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

---

## Docker

### Dockerfile

Create `Dockerfile`:

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install pnpm
RUN npm install -g pnpm

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source
COPY . .

# Build application
RUN pnpm build

# Production stage
FROM node:18-alpine AS runner

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy necessary files
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Expose port
EXPOSE 3000

# Set environment
ENV NODE_ENV production
ENV PORT 3000

# Start application
CMD ["node", "server.js"]
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_APP_URL=http://localhost:3000
    restart: unless-stopped
```

### Build and Run

```bash
# Build image
docker build -t unit-converter .

# Run container
docker run -p 3000:3000 unit-converter

# Or use docker-compose
docker-compose up -d
```

### Update `next.config.mjs`

For Docker standalone mode:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    outputFileTracingRoot: undefined
  }
}

export default nextConfig
```

---

## Self-Hosted (VPS)

Deploy to your own server (Ubuntu/Debian).

### Prerequisites

- Ubuntu 20.04+ or Debian 11+
- Domain name (optional)
- SSH access

### Setup Steps

1. **SSH into your server:**
   ```bash
   ssh user@your-server-ip
   ```

2. **Install Node.js and pnpm:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   npm install -g pnpm
   ```

3. **Install PM2 (Process Manager):**
   ```bash
   npm install -g pm2
   ```

4. **Clone your repository:**
   ```bash
   git clone https://github.com/yourusername/unit-converter.git
   cd unit-converter
   ```

5. **Install dependencies:**
   ```bash
   pnpm install
   ```

6. **Build the application:**
   ```bash
   pnpm build
   ```

7. **Start with PM2:**
   ```bash
   pm2 start npm --name "unit-converter" -- start
   pm2 save
   pm2 startup
   ```

### Setup Nginx Reverse Proxy

1. **Install Nginx:**
   ```bash
   sudo apt install nginx
   ```

2. **Create Nginx config:**
   ```bash
   sudo nano /etc/nginx/sites-available/unit-converter
   ```

3. **Add configuration:**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com www.your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

4. **Enable site:**
   ```bash
   sudo ln -s /etc/nginx/sites-available/unit-converter /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

### Setup SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

### Auto-Deploy with GitHub Webhooks

1. **Create deploy script** (`deploy.sh`):
   ```bash
   #!/bin/bash
   cd /path/to/unit-converter
   git pull origin main
   pnpm install
   pnpm build
   pm2 restart unit-converter
   ```

2. **Make executable:**
   ```bash
   chmod +x deploy.sh
   ```

3. **Setup webhook receiver** (use webhook tools or custom server)

---

## Environment Variables

### Local Development

Create `.env.local`:

```env
# App Configuration
NEXT_PUBLIC_APP_NAME="Unit Converter"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Analytics (optional)
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"

# Feature Flags
NEXT_PUBLIC_ENABLE_CUSTOM_CONVERSIONS=true
NEXT_PUBLIC_ENABLE_HISTORY=true
```

### Production

Set these on your deployment platform:

**Vercel:**
- Project Settings → Environment Variables

**Netlify:**
- Site Settings → Build & Deploy → Environment

**Docker:**
```bash
docker run -e NEXT_PUBLIC_APP_URL="https://your-domain.com" ...
```

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_APP_URL` | Your app's URL | `https://converter.app` |
| `NODE_ENV` | Environment | `production` |

---

## Custom Domain

### Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as shown
4. Wait for DNS propagation (5 minutes - 48 hours)

### Netlify

1. Go to Domain Settings
2. Add custom domain
3. Configure DNS:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5
   
   Type: CNAME
   Name: www
   Value: your-app.netlify.app
   ```

### Self-Hosted

1. Point A record to your server IP:
   ```
   Type: A
   Name: @
   Value: YOUR_SERVER_IP
   
   Type: A
   Name: www
   Value: YOUR_SERVER_IP
   ```

2. SSL already configured if you used Certbot above

---

## Performance Optimization

### Enable Caching

Add to `next.config.mjs`:

```javascript
const nextConfig = {
  compress: true,
  generateEtags: true,
  poweredByHeader: false,
  
  async headers() {
    return [
      {
        source: '/(.*).(jpg|jpeg|png|gif|ico|svg|webp)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}
```

### Enable Analytics

```bash
# Vercel Analytics
pnpm add @vercel/analytics

# Google Analytics
pnpm add @next/third-parties
```

---

## Monitoring

### Vercel

Built-in analytics and monitoring in dashboard.

### Self-Hosted

Setup monitoring with PM2:

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs unit-converter

# Setup notifications
pm2 install pm2-slack
```

---

## Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf .next
rm -rf node_modules
pnpm install
pnpm build
```

### Port Already in Use

```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Out of Memory

Increase Node memory:

```bash
NODE_OPTIONS=--max-old-space-size=4096 pnpm build
```

---

## Checklist

Before deploying to production:

- [ ] Environment variables set correctly
- [ ] Build completes successfully locally
- [ ] All features tested (mobile + desktop)
- [ ] Dark/light themes work
- [ ] No console errors
- [ ] Analytics configured (optional)
- [ ] Custom domain configured (optional)
- [ ] SSL certificate active
- [ ] Monitoring setup
- [ ] Backup strategy in place

---

**Your app is now live! 🎉**

Need help? Open an issue on GitHub.
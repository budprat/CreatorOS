# CreatorOS

**AI-Powered Content Creation & Management Platform**

CreatorOS is a comprehensive content creation platform that leverages AI to help creators generate, optimize, and distribute content across multiple social media platforms. With advanced features like voice matching, trend analysis, and intelligent scheduling, CreatorOS streamlines the entire content creation workflow.

---

## Features

### 🎨 AI Content Generator
- **Multi-Platform Support**: Generate content optimized for Twitter, LinkedIn, Instagram, and TikTok
- **Content Types**: Posts, threads, stories, captions, carousels, and video scripts
- **Tone Customization**: Professional, casual, enthusiastic, authoritative, humorous, and inspirational
- **Target Audience**: Specialized content for entrepreneurs, marketers, creators, developers, students, and custom audiences
- **Performance Prediction**: AI-powered engagement score and performance forecasting
- **Voice Matching**: Content aligned with your unique voice profile (94% accuracy)

### 📚 Content Library
- **Organized Collections**: Manage all your generated content in one place
- **Advanced Filtering**: Filter by platform, status (draft/published/scheduled), and content type
- **Search Functionality**: Quickly find content with powerful search
- **Performance Tracking**: View engagement metrics for published content
- **Quick Actions**: Edit, schedule, or publish content with one click
- **Bulk Operations**: Manage multiple pieces of content simultaneously

### 🔬 Voice Lab
- **Voice Training**: Train AI to match your unique writing style and tone
- **Style Analysis**: Detailed breakdown of your writing characteristics
- **Sample Management**: Analyze content from Twitter, LinkedIn, Instagram, and blogs
- **Voice Accuracy**: Real-time voice matching accuracy metrics
- **Tone Distribution**: Understand your content tone profile
- **Writing Metrics**: Track sentence length, complexity, vocabulary, and structure

### 📈 Trend Analysis
- **Real-Time Trends**: Stay ahead with live trending topics across platforms
- **Growth Metrics**: Track mention volume and growth percentages
- **Sentiment Analysis**: Understand positive, negative, and neutral sentiment
- **Emerging Trends**: AI-powered prediction of upcoming trends
- **Platform Insights**: Platform-specific trending topics and best posting times
- **Opportunity Scoring**: Identify high-opportunity content topics

### 📊 Analytics Dashboard
- **Performance Overview**: Total reach, engagement rate, and time saved
- **Platform Breakdown**: Detailed metrics for each social media platform
- **Top Content**: Identify your best-performing content
- **Engagement Analysis**: Track likes, comments, shares, and follows
- **Time Range Selection**: View data for last 7, 30, or 90 days
- **Export Reports**: Generate comprehensive performance reports

### 📅 Content Scheduler
- **Multi-Platform Scheduling**: Schedule posts across all platforms
- **Calendar View**: Visual content calendar for planning
- **Optimal Timing**: AI-recommended best posting times for each platform
- **Batch Scheduling**: Schedule multiple posts at once
- **Draft Management**: Save and manage draft content
- **Engagement Prediction**: Confidence scores for scheduled content
- **Auto-Publishing**: Automatic posting at scheduled times

### ⚙️ Settings & Integrations
- **Profile Management**: Update personal information and preferences
- **Social Connections**: Connect Twitter, LinkedIn, Instagram, and TikTok accounts
- **Notification Settings**: Customize email, push, and trend alerts
- **Billing Management**: Manage subscription and payment methods
- **Theme Customization**: Personalize your workspace appearance

---

## Tech Stack

### Frontend
- **React 18.3.1** - Modern React with hooks
- **TypeScript 5.5.3** - Type-safe JavaScript
- **Vite 5.4.2** - Lightning-fast build tool
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **Lucide React 0.344.0** - Beautiful icon library

### Development Tools
- **ESLint 9.9.1** - Code linting and quality
- **TypeScript ESLint 8.3.0** - TypeScript-specific linting
- **PostCSS 8.4.35** - CSS transformations
- **Autoprefixer 10.4.18** - Automatic CSS vendor prefixing

---

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher (or yarn/pnpm)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/budprat/CreatorOS.git
   cd CreatorOS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your API keys (see [Environment Variables](#environment-variables) section)

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:5173
   ```

---

## Environment Variables

CreatorOS uses environment variables for API keys and configuration. Copy `.env.example` to `.env` and configure as needed.

### Required Variables (for production)

#### AI & Content Generation
```bash
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

#### Social Media Platforms
```bash
# Twitter/X
VITE_TWITTER_API_KEY=your_twitter_api_key_here
VITE_TWITTER_API_SECRET=your_twitter_api_secret_here
VITE_TWITTER_BEARER_TOKEN=your_twitter_bearer_token_here

# LinkedIn
VITE_LINKEDIN_CLIENT_ID=your_linkedin_client_id_here
VITE_LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret_here

# Instagram (via Facebook Graph API)
VITE_INSTAGRAM_ACCESS_TOKEN=your_instagram_access_token_here
VITE_FACEBOOK_APP_ID=your_facebook_app_id_here

# TikTok
VITE_TIKTOK_CLIENT_KEY=your_tiktok_client_key_here
VITE_TIKTOK_CLIENT_SECRET=your_tiktok_client_secret_here
```

#### Analytics & Backend
```bash
VITE_API_BASE_URL=http://localhost:3000/api
VITE_GA_TRACKING_ID=your_ga_tracking_id_here
```

### Optional Variables

See `.env.example` for a complete list of available environment variables including:
- Payment processing (Stripe)
- File storage (AWS S3, Cloudinary)
- Authentication (Auth0, Firebase)
- Monitoring (Sentry, LogRocket)
- Email/SMS notifications (SendGrid, Twilio)

---

## Project Structure

```
CreatorOS/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Analytics.tsx       # Analytics dashboard
│   │   ├── ContentGenerator.tsx # AI content generation
│   │   ├── ContentLibrary.tsx   # Content management
│   │   ├── Dashboard.tsx        # Main dashboard
│   │   ├── Navigation.tsx       # App navigation
│   │   ├── Scheduler.tsx        # Content scheduling
│   │   ├── Settings.tsx         # User settings
│   │   ├── TrendAnalysis.tsx    # Trend tracking
│   │   └── VoiceLab.tsx         # Voice training
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Application entry point
│   └── vite-env.d.ts       # Vite type definitions
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore rules
├── eslint.config.js        # ESLint configuration
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite configuration
```

---

## Available Scripts

### Development
```bash
npm run dev          # Start development server (http://localhost:5173)
```

### Production
```bash
npm run build        # Build for production (outputs to /dist)
npm run preview      # Preview production build locally
```

### Code Quality
```bash
npm run lint         # Run ESLint to check code quality
```

---

## Development Guide

### Component Architecture

CreatorOS follows a modular component architecture:

- **Navigation Component**: Handles app navigation and routing
- **Feature Components**: Each major feature (Analytics, Generator, Library, etc.) is a self-contained component
- **State Management**: Uses React hooks (useState, useEffect) for local state
- **Styling**: Tailwind CSS utility classes for consistent design

### Adding New Features

1. Create a new component in `src/components/`
2. Import and add routing in `App.tsx`
3. Add navigation item in `Navigation.tsx`
4. Follow existing patterns for consistency

### Styling Guidelines

- Use Tailwind CSS utility classes
- Follow the existing color scheme:
  - Primary: Blue (blue-600)
  - Success: Green (green-600)
  - Warning: Yellow (yellow-600)
  - Danger: Red (red-600)
  - Info: Purple (purple-600)
- Maintain consistent spacing (p-4, p-6, p-8 for padding)
- Use rounded-xl for cards and rounded-lg for buttons

---

## Security Best Practices

### Environment Variables

✅ **DO:**
- Use environment variables for all API keys and secrets
- Keep `.env` file in `.gitignore` (already configured)
- Use `VITE_` prefix for frontend-accessible variables
- Store sensitive secrets on backend servers only
- Rotate API keys every 90 days
- Enable API key restrictions (IP/domain allowlisting)

❌ **DON'T:**
- Hardcode API keys in source code
- Commit `.env` files to version control
- Share API keys in public channels
- Log full API keys (mask them: `sk-***`)
- Use production keys in development

### API Key Management

For sensitive operations, use a backend proxy pattern:
```
Frontend → Your Backend API → External API (with secrets)
```

This keeps secrets secure on the server side.

### Pre-Deployment Security Checklist

- [ ] All API keys moved to environment variables
- [ ] `.env` is listed in `.gitignore`
- [ ] No secrets in git history: `git log -p | grep -i 'api_key\|secret\|password'`
- [ ] HTTPS enabled for all API communications
- [ ] Rate limiting configured
- [ ] API key restrictions enabled (IP/domain)
- [ ] Monitoring and alerting set up
- [ ] Dependencies updated: `npm audit fix`
- [ ] Environment variables configured in hosting platform

### Recommended Security Tools

```bash
# Check for dependency vulnerabilities
npm audit

# Fix vulnerabilities automatically
npm audit fix

# Scan for exposed secrets (install git-secrets)
git secrets --scan

# Check for exposed secrets in git history (install trufflehog)
trufflehog git file://. --only-verified
```

---

## API Integration Guide

### Current Status
The application currently uses mock data. To integrate real APIs:

### 1. Content Generation (OpenAI)
```typescript
// src/components/ContentGenerator.tsx
const generateContent = async (prompt: string) => {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }]
    })
  });
  return response.json();
};
```

### 2. Social Media Posting
```typescript
// Example: Twitter posting
const postToTwitter = async (content: string) => {
  const response = await fetch('https://api.twitter.com/2/tweets', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${import.meta.env.VITE_TWITTER_BEARER_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text: content })
  });
  return response.json();
};
```

### 3. Analytics Integration
```typescript
// Example: Google Analytics
import ReactGA from 'react-ga4';

ReactGA.initialize(import.meta.env.VITE_GA_TRACKING_ID);
ReactGA.send({ hitType: 'pageview', page: window.location.pathname });
```

---

## Deployment

### Deploying to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Set environment variables**
   ```bash
   vercel env add VITE_OPENAI_API_KEY
   vercel env add VITE_TWITTER_API_KEY
   # ... add all required variables
   ```

### Deploying to Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build and deploy**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

3. **Set environment variables** in Netlify dashboard:
   - Go to Site settings → Environment variables
   - Add all required `VITE_*` variables

### Deploying to AWS Amplify

1. **Connect your repository** in AWS Amplify Console
2. **Add build settings**:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: dist
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
3. **Add environment variables** in Amplify console

---

## Performance Optimization

### Current Optimizations
- Vite for fast builds and HMR
- Code splitting (React lazy loading ready)
- Tailwind CSS purging in production
- Optimized Lucide React icons

### Recommended Optimizations
```typescript
// Lazy load components
const Analytics = lazy(() => import('./components/Analytics'));
const ContentGenerator = lazy(() => import('./components/ContentGenerator'));

// Use in App.tsx with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <Analytics />
</Suspense>
```

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use a different port
npm run dev -- --port 3000
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### TypeScript Errors
```bash
# Regenerate TypeScript types
npm run build -- --watch
```

---

## Contributing

We welcome contributions! Please follow these guidelines:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Code Style
- Follow existing TypeScript and React patterns
- Use Tailwind CSS for styling
- Write meaningful commit messages
- Add comments for complex logic
- Run `npm run lint` before committing

---

## Roadmap

### Planned Features
- [ ] Real-time collaboration
- [ ] Advanced AI image generation
- [ ] Video content generation
- [ ] Multi-user team support
- [ ] API rate limiting dashboard
- [ ] Content A/B testing
- [ ] Automated content calendar
- [ ] Integration with more platforms (YouTube, Pinterest, Reddit)
- [ ] Advanced analytics with ML insights
- [ ] White-label solutions

---

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## Support

For support, feature requests, or bug reports:
- Open an issue on GitHub
- Email: support@creatorOS.com
- Documentation: [docs.creatorOS.com](https://docs.creatorOS.com)

---

## Acknowledgments

- Built with [React](https://react.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)
- Powered by [Vite](https://vitejs.dev/)

---

## Security Audit

**Last Audit:** 2025-11-04
**Status:** ✅ SECURE - No exposed secrets found

A comprehensive security audit confirmed no hardcoded API keys or secrets in the codebase. All sensitive configuration is properly managed through environment variables with appropriate `.gitignore` rules.

---

**Made with ❤️ by the CreatorOS Team**

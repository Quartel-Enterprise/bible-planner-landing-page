# Bible Planner - Landing Page

A modern, multilingual landing page for the Bible Planner mobile application. Built with React, TypeScript, and Vite, featuring a beautiful design with dark/light theme support and complete internationalization.

🌐 **Live Site**: [https://bibleplanner.app/](https://www.bibleplanner.app/)

<img src="./public/logo.png" alt="Screenshot" />

## ✨ Features

- 🌍 **Multilingual Support** - Available in English, Portuguese (BR), and Spanish
- 🌓 **Dark/Light Theme** - Automatic system preference detection with manual toggle
- 📱 **Responsive Design** - Optimized for all screen sizes
- 🎨 **Modern UI** - Beautiful animations and smooth transitions
- 🚀 **Fast Performance** - Built with Vite for lightning-fast builds
- ♿ **Accessible** - Follows web accessibility best practices
- 🔒 **Privacy-First** - Dedicated privacy policy page
- 📲 **Smart Platform Detection** - Automatically prioritizes iOS/Android buttons based on user's device
- 📈 **UTM Tracking** - Built-in support for tracking traffic sources via standard UTM parameters

## 🛠️ Tech Stack

### Core
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server

### Styling
- **Vanilla CSS** - Pure CSS with CSS Variables: the tokens in `src/index.css`, the landing in `src/styles/landing.css`
- **CSS Animations** - Smooth fade-in and slide-up effects

### Internationalization
- **react-i18next** - React integration for i18next
- **i18next** - Internationalization framework
- **i18next-browser-languagedetector** - Automatic language detection

### Icons
- **lucide-react** - Modern icon library
- **Custom SVG Components** - Platform-specific icons (Android, Apple, Windows)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/bible-planner-landing-page.git
cd bible-planner-landing-page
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

## 🚀 Build & Deploy

### Build for Production
```bash
npm run build
```

The optimized files will be in the `dist` folder.

### Preview Production Build
```bash
npm run preview
```

### Deploy
The site runs on Cloudflare Pages: every push to `main` deploys it. See [Hosting](docs/hosting.md).

## 🌍 Supported Languages

- 🇺🇸 **English** (en)
- 🇧🇷 **Portuguese** (pt-BR)
- 🇪🇸 **Spanish** (es)

The language is automatically detected from the browser settings, but users can manually switch languages using the language selector in the header.

## 🎨 Theming

The application supports both light and dark themes:

- **Automatic Detection**: Respects user's system preference (`prefers-color-scheme`)
- **Manual Choice**: Light, dark or system, in the header's theme menu, kept for the next visit

## 📄 Landing page

The landing (`src/landing/`) follows Blitz Split's site: a hero with a working phone, a bento of features with small
demos, the steps, the platforms, Free and Pro, privacy and the FAQ.

- **Words**: `src/landing/copy.ts`, one object per language with the same shape, so a missing translation fails the
  build. They promise what the stores' listings do (`fastlane/metadata` in bible-planner-client): change them together.
- **The phone** (`PhonePreview.tsx`) shows week 16 of the app's own plans; marking a day moves every number.
- **Scripture** is quoted from public domain texts: the World English Bible, the Almeida of 1911 and the Reina-Valera of
  1909, the last two with today's spelling.
- **The narration** of the listening example (`src/assets/landing/narration-*.mp3`) was generated with ElevenLabs, with
  each verse's start in `demos.tsx`. The Spanish copy says the app's own narration is coming: update it when it ships.
- **Motion** hangs on `.motion`, which `index.html` sets unless the visitor asked for reduced motion.

## 📊 Analytics

For a detailed list of tracked events, see [Analytics Events](docs/analytics_events.md).

## 🎛️ Remote Configuration

The application uses Firebase Remote Config for real-time feature management. For setup instructions, see [Remote Configuration](docs/remote_config.md).

## 📝 Release Notes

The site serves the feed the Bible Planner apps read their release notes from, `/release-notes/<language>.json`, built from one file per version and language in `release-notes/`. See [Release notes](docs/release-notes.md).

## ⚖️ Legal pages

The privacy policy and the terms of service are written once, in Markdown (`public/legal/<page>.<language>.md`), which both the site's pages and the apps draw. See [Legal pages](docs/legal.md).

## 🔗 Episode share links

`https://www.bibleplanner.app/e/<book>/<number>` is an episode's share link: link-preview crawlers get the episode's meta tags, a browser is redirected to the web app, and the installed apps open it themselves (`/.well-known/`). See [Episode share links](docs/episode-links.md).

## 🔁 CI

Every pull request is tested and built (`npm test`, `npm run build`) and reviewed by Claude when it opens; the `ai-review` label asks for another review. The `merge-when-green` label squash merges a pull request once every check passed and every review conversation is resolved. See [CI](docs/ci.md), including the secrets it needs.

## 📄 License

This project is part of the Bible Planner application suite.

© 2025 Quartel Enterprise. All rights reserved.

---

**Made with ❤️ for Bible readers worldwide**

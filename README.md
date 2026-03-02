# AIRI - AI Companion MVP

<p align="center">
  <img src="https://img.shields.io/github/stars/moeru-ai/airi" alt="stars">
  <img src="https://img.shields.io/github/license/moeru-ai/airi" alt="license">
</p>

> A lightweight AI companion web app inspired by [AIRI](https://github.com/moeru-ai/airi) - Self-hosted AI Companion with 21k+ GitHub stars.

## ✨ Features

- 💬 **AI Chat** - Conversational AI companion
- 🎭 **Personality** - Warm, caring, and playful
- 🌙 **Dark Theme** - Beautiful glassmorphism UI
- 📱 **Responsive** - Works on desktop and mobile
- 🔌 **Free Tier** - Uses OpenRouter (includes free credits)

## 🚀 Quick Start

### 1. Get Free API Key

1. Visit [OpenRouter.ai](https://openrouter.ai)
2. Sign up for free account
3. Copy your API key from the dashboard

### 2. Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 3. Deploy to Vercel

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/airi-mvp)

## 🛠️ Tech Stack

- **Framework**: React + TypeScript
- **Styling**: TailwindCSS
- **Build Tool**: Vite
- **AI API**: OpenRouter (supports GPT, Claude, Llama and more)

## 📝 Usage

1. Enter your OpenRouter API key
2. Start chatting with AIRI
3. AIRI will remember your conversation during the session

## 🔧 Configuration

You can modify the character personality in `src/App.tsx`:

```typescript
const CHARACTER_PROMPT = `You are AIRI, a friendly and caring AI companion...`
```

## 📄 License

MIT License - feel free to use for your own projects!

---

<p align="center">Made with 💕 inspired by <a href="https://github.com/moeru-ai/airi">AIRI Project</a></p>

# UCB Valentine

A premium, mobile-responsive web app where university students can exchange anonymous digital gifts and secret appreciation messages.

## Features
- **Authentication**: Simple login with generic usernames (kept secret) and public surnames.
- **Glassmorphism UI**: Beautiful, modern design with rose themes.
- **Digital Gifts**: Send virtual roses, chocolates, letters, poems, etc.
- **Secret Messages**: Anonymous messaging with AI moderation.
- **Vault**: View received gifts and messages.
- **Social Sharing**: Share your Valentine's stats.

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   - Create a `.env` file in the root directory.
   - Add your Google Gemini API Key for moderation (optional for demo, required for security):
     ```
     VITE_GEMINI_API_KEY=your_api_key_here
     ```

3. **Run Locally**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## Tech Stack
- React + Vite
- Tailwind CSS
- Lucide React (Icons)
- Google Gemini AI (Moderation)
- Sonner (Toasts)
- Framer Motion (Animations)

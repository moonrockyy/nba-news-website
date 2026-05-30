# NBA Daily News Blog

A modern NBA news blog built with Next.js 14, TypeScript, TailwindCSS, and shadcn/ui components.

## Features

- **Modern UI**: Beautiful, responsive design with TailwindCSS
- **Blog Posts**: Dynamic news articles with categories and metadata
- **Live Scores**: Real-time game scores with live game indicators
- **Player Stats**: NBA player statistics and leaderboards
- **Team Information**: Complete NBA team directory with details
- **Standings Page**: NBA conference standings with team records
- **Responsive Design**: Works perfectly on all devices
- **Fast Performance**: Built with Next.js App Router for optimal speed

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Real NBA Data Integration

This blog includes an API service layer (`lib/nba-api.ts`) that can fetch real NBA data from external APIs.

### Setting Up Real Data

1. Get a free API key from [balldontlie.io](https://www.balldontlie.io/)
2. Create a `.env.local` file in the project root:
```bash
cp .env.example .env.local
```
3. Add your API key to `.env.local`:
```
NEXT_PUBLIC_NBA_API_URL=https://api.balldontlie.io/v1
NEXT_PUBLIC_NBA_API_KEY=your_api_key_here
```
4. The API service will automatically use real data when the key is configured

### Current Data

The blog currently uses realistic sample data for:
- Today's games (May 30, 2026)
- Live game with real-time status
- Current NBA news and storylines
- Player statistics for active NBA stars
- Team information for all NBA teams

## Project Structure

- `app/` - Next.js App Router pages
- `components/` - Reusable React components
- `components/ui/` - shadcn/ui components
- `data/` - Static data (posts, games, players, teams)
- `lib/` - Utility functions and API service
- `lib/nba-api.ts` - NBA API integration layer

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Lucide React** - Icon library

## Customization

- **Blog Posts**: Edit `data/posts.ts` to add new articles
- **Games**: Edit `data/games.ts` to update scores and schedules
- **Players**: Edit `data/players.ts` to update player statistics
- **Teams**: Edit `data/teams.ts` to update team information
- **Standings**: Edit `app/standings/page.tsx` to modify conference arrays

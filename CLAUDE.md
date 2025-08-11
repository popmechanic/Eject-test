# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based Fortune Cookie Factory application that generates AI-powered fortune cookies with personalized messages, images, and zodiac predictions. The app uses modern React patterns with hooks and integrates with external AI services for content generation and image creation.

## Key Technologies & Dependencies

- **Frontend**: React 19 with Vite as the build tool and dev server
- **Styling**: Tailwind-style utility classes with custom color palette (`#ffd670`, `#ff9770`, `#70d6ff`, `#ff70a6`, `#e9ff70`)
- **Database**: Fireproof database via `use-fireproof` hook for local-first data storage
- **AI Integration**: `call-ai` library for fortune generation with structured schema responses
- **Image Generation**: `use-vibes` library (`ImgGen` component) for AI-generated cookie images
- **Linting**: ESLint with React hooks and refresh plugins

## Development Commands

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Preview production build
npm run preview
```

## Architecture & Code Patterns

### Component Structure
- Single main component `FortuneCookieFactory` in `App.jsx` (non-standard naming - component doesn't match filename)
- Uses React hooks for state management: `useState`, `useEffect`, `useFireproof`
- Live queries with Fireproof: `useLiveQuery` for real-time data updates

### Data Flow
1. **Fortune Generation**: User input → AI service call → structured JSON response → Fireproof database storage
2. **Real-time Updates**: Database changes automatically update UI via `useLiveQuery`
3. **Image Generation**: Linked to fortune records via `_id`, handled by `ImgGen` component

### Key Data Structures
```javascript
// Fortune document structure
{
  type: "fortune",
  fortune: string,        // Main fortune message
  luckyNumber: integer,   // 1-99
  luckyZodiac: string,    // Zodiac sign
  lifeTip: string,        // Additional advice
  prompt: string,         // Image generation prompt
  createdAt: timestamp,
  mood: string           // User's input mood
}
```

### State Management
- Component-level state using `useState`
- External state via Fireproof database with live queries
- Key state variables: `isGenerating`, `selectedFortune`, `showAnimation`, `userMood`

### Styling Approach
- Inline Tailwind-style classes with bold, playful design
- Custom color scheme with high contrast borders (`border-[#242424]`)
- Responsive design with grid layouts and mobile-first approach
- Animation effects using CSS transforms and transitions

## API Integration Patterns

### AI Fortune Generation
Uses `call-ai` with structured schema for consistent response format. Always wrap in try-catch and handle loading states.

### Image Generation
`ImgGen` component automatically handles image generation based on fortune prompts. Pass `_id` and `database` props.

## Important Notes

- App uses non-standard file structure (main component in `App.jsx` but exports `FortuneCookieFactory`)
- Fireproof database provides offline-first functionality with real-time sync
- All UI interactions should maintain the playful, colorful aesthetic
- Fortune generation includes mood-based personalization when user provides input
- ESLint configured with custom rule for unused variables with pattern `^[A-Z_]`
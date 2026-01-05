# CryptoBoom - Cryptocurrency Dashboard

## Overview

CryptoBoom is a cryptocurrency market dashboard that displays trending coins, top gainers, and provides AI-powered market analysis. The application fetches real-time data from the CoinGecko API and uses OpenAI's GPT models to generate market insights.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack Query (React Query) for server state
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Charts**: Recharts for visualizing crypto price trends

The frontend follows a component-based architecture with:
- Pages in `client/src/pages/`
- Reusable components in `client/src/components/`
- Custom hooks in `client/src/hooks/`
- UI primitives in `client/src/components/ui/`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with tsx for TypeScript execution
- **Build**: Vite for client bundling, esbuild for server bundling
- **API Pattern**: RESTful endpoints under `/api/` prefix

Key server modules:
- `server/routes.ts` - API route definitions
- `server/storage.ts` - Database abstraction layer
- `server/lib/coingecko.ts` - CoinGecko API integration

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts`
- **Migrations**: Drizzle Kit with `drizzle-kit push` for schema sync

Current database tables:
- `users` - Basic user authentication
- `conversations` - AI chat conversation storage
- `messages` - Individual chat messages

### Shared Code
The `shared/` directory contains code used by both frontend and backend:
- `shared/schema.ts` - Drizzle database schemas and Zod validation
- `shared/routes.ts` - API route definitions with Zod schemas for type-safe requests/responses

## External Dependencies

### Third-Party APIs
- **CoinGecko API**: Free cryptocurrency market data (trending coins, market prices, gainers)
- **OpenAI API**: GPT-4o for market analysis and chat functionality (via Replit AI Integrations)

### AI Integrations
Located in `server/replit_integrations/`:
- **Chat**: Conversation management with OpenAI chat completions
- **Image**: Image generation using gpt-image-1 model
- **Batch**: Utility for batch processing with rate limiting

### Environment Variables Required
- `DATABASE_URL` - PostgreSQL connection string
- `AI_INTEGRATIONS_OPENAI_API_KEY` - OpenAI API key
- `AI_INTEGRATIONS_OPENAI_BASE_URL` - OpenAI API base URL (for Replit integration)

### Key NPM Dependencies
- `drizzle-orm` + `pg` - Database ORM and PostgreSQL driver
- `@tanstack/react-query` - Async state management
- `axios` - HTTP client for external APIs
- `zod` - Schema validation
- `framer-motion` - Animations
- `recharts` - Chart visualizations
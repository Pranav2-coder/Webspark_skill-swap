# SkillSwap - Skill Exchange Platform

## Overview

SkillSwap is a React web application that facilitates skill exchange between users through a time-banking system. Users can teach skills they know to earn credits and use those credits to learn new skills from others. The platform features AI-powered skill matching, gamification elements, community features, and monetization through premium subscriptions and certification programs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library using the "new-york" style
- **State Management**: React Context API for global state (authentication, user data, credits, XP)
- **Data Fetching**: TanStack React Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation resolvers
- **UI Components**: Comprehensive set of Radix UI primitives wrapped in shadcn/ui components

### Backend Architecture
- **Framework**: Express.js server with TypeScript
- **API Design**: RESTful endpoints under `/api` prefix for authentication, users, sessions, and community features
- **Database Layer**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Data Storage**: In-memory storage implementation (MemStorage) for development, designed to be replaceable with actual database
- **Session Management**: Express sessions with PostgreSQL store for production

### Authentication System
- **Primary**: Email/password authentication with bcrypt hashing (currently stubbed)
- **Social Auth**: Firebase Authentication integration for Google OAuth (stubbed for development)
- **Session Management**: JWT-like session storage in localStorage for client-side state persistence
- **Authorization**: Context-based user state management with role-based access patterns

### Database Schema
- **Users**: Complete profile management with skills offered/wanted, gamification stats (XP, level, streak, badges), and premium status
- **Sessions**: Skill exchange sessions with teacher/learner roles, scheduling, rating, and feedback
- **Community Posts**: User-generated content with image support and engagement features
- **Store Items**: Credit packages and premium offerings for monetization

### Development Architecture
- **Build System**: Vite for frontend bundling, esbuild for server bundling
- **Development Server**: Hot module replacement with Vite middleware integration
- **Type Safety**: Shared TypeScript schemas between client and server using Drizzle Zod
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

## External Dependencies

### Core Technologies
- **React 18**: Frontend framework with modern hooks and concurrent features
- **Express.js**: Backend web framework for Node.js
- **Drizzle ORM**: Type-safe SQL ORM with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL database provider

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Radix UI**: Headless component primitives for accessibility
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Touch-friendly carousel component

### State and Data Management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Performant form library with validation
- **Zod**: TypeScript-first schema validation

### Authentication Services
- **Firebase Authentication**: OAuth and social login provider (stubbed)
- **connect-pg-simple**: PostgreSQL session store for Express

### Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking across the application
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Database and ORM
- **PostgreSQL**: Primary database system
- **Drizzle Kit**: Database migration and schema management tools
- **@neondatabase/serverless**: Serverless PostgreSQL client
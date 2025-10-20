# Overview

CapyBot is an AI-powered SAT study assistant application that helps students analyze SAT questions and track their learning progress. The application features a chat-based interface where students can submit SAT questions and receive detailed analysis including correct answers, step-by-step explanations, logic patterns, and difficulty assessments. The system provides personalized score tracking across Math and English sections with progress visualization.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and follows a component-based architecture. Key architectural decisions include:

- **React Router**: Uses Wouter for lightweight client-side routing with simple path-based navigation
- **State Management**: Leverages React Query (TanStack Query) for server state management and caching, with local state handled by React hooks
- **UI Framework**: Implements shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Uses Tailwind CSS with a custom design system featuring educational-focused color schemes and spacing
- **Theme System**: Supports light/dark mode with CSS custom properties and local storage persistence

## Backend Architecture
The backend follows a REST API architecture with Express.js:

- **Express Server**: Handles HTTP requests with middleware for JSON parsing, logging, and error handling
- **API Design**: RESTful endpoints for question analysis, user data, and progress tracking
- **AI Integration**: Integrates with Google Gemini AI (gemini-2.5-flash) for SAT question analysis with structured JSON responses and comprehensive tutoring methodology
- **Error Handling**: Centralized error handling with appropriate HTTP status codes

## Data Storage
The application uses a dual storage approach:

- **Database Schema**: Designed with Drizzle ORM for PostgreSQL with tables for users, questions, and analyses
- **In-Memory Storage**: Implements fallback memory storage for development and testing environments
- **Session Management**: Uses connect-pg-simple for PostgreSQL-backed session storage

## Authentication and Authorization
Currently implements anonymous user support with infrastructure ready for user authentication:

- **User Management**: Database schema supports username/password authentication
- **Session Handling**: Express sessions configured for user state persistence
- **Authorization**: Anonymous access pattern with extensible user-based permissions

## Design System
The application implements a comprehensive design system inspired by educational platforms:

- **Color Palette**: Brand blue primary colors with success green and warning orange accents
- **Typography**: Inter font family for readability with defined hierarchy
- **Component Patterns**: Chat interface with conversational bubbles, score displays, and progress tracking
- **Responsive Design**: Mobile-first approach with adaptive layouts

# External Dependencies

## AI Services
- **Google Gemini API**: gemini-2.5-flash model for SAT question analysis and educational content generation
- **API Configuration**: Comprehensive SAT tutoring system prompt with subject-specific strategies (Reading, Vocabulary, Writing/Grammar, Math)
- **Structured Output**: JSON schema-based responses for consistent analysis format

## Database Services
- **PostgreSQL**: Primary database for persistent data storage
- **Neon Database**: Serverless PostgreSQL provider for cloud deployment

## Frontend Libraries
- **Radix UI**: Accessible component primitives for consistent UI patterns
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **React Query**: Server state management and caching
- **Wouter**: Lightweight routing solution

## Development Tools
- **Vite**: Build tool and development server with HMR support
- **TypeScript**: Type safety and enhanced developer experience
- **Drizzle Kit**: Database migration and schema management
- **ESBuild**: Fast bundling for production builds

## Session and Security
- **Express Session**: Server-side session management
- **connect-pg-simple**: PostgreSQL session store adapter
- **CORS Configuration**: Cross-origin request handling for API access
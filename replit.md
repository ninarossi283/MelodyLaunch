# Music Studio Web Application

## Overview

This is a full-stack web application for "Born to Win Records" - a professional music studio platform. The application features a modern React frontend with a music-themed design, built with TypeScript and styled using Tailwind CSS with shadcn/ui components. The backend is powered by Express.js with PostgreSQL database integration using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Component Library**: shadcn/ui components built on Radix UI primitives
- **State Management**: TanStack React Query for server state management
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with `/api` prefix
- **Error Handling**: Centralized error handling middleware
- **Development**: Hot reload with Vite integration in development mode

### Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless integration
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Environment-based database URL configuration

### Authentication & Storage
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development
- **Session Management**: PostgreSQL-based session storage using connect-pg-simple
- **User Management**: Basic user schema with username/password authentication

### UI/UX Design System
- **Design Language**: Modern dark theme with cyan/blue accent colors
- **Typography**: Inter font family with Orbitron for headings
- **Components**: Comprehensive UI component library including forms, dialogs, navigation
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Animations**: Custom CSS animations for music visualizer and floating elements

### Development Workflow
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared schemas
- **Code Quality**: ESLint and TypeScript compiler checks
- **Asset Management**: Static asset handling with proper imports and bundling
- **Environment Configuration**: Environment-based configuration for different deployment stages

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **express**: Web application framework for Node.js
- **react**: UI library for building user interfaces
- **@tanstack/react-query**: Server state management for React

### UI Component Libraries
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library for React applications
- **class-variance-authority**: Utility for creating variant-based component APIs

### Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking for JavaScript
- **drizzle-kit**: CLI tools for database schema management
- **wouter**: Minimalist routing library for React

### Specialized Libraries
- **react-hook-form**: Forms library with validation support
- **date-fns**: Date utility library for JavaScript
- **embla-carousel-react**: Carousel component for React
- **cmdk**: Command palette component library

### Session & Security
- **connect-pg-simple**: PostgreSQL session store for Express
- **nanoid**: URL-safe unique string ID generator

The architecture follows modern full-stack development patterns with clear separation of concerns, type safety throughout the stack, and a component-based frontend architecture that promotes reusability and maintainability.
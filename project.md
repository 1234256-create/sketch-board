# Digital Whiteboard Application

## Overview

A collaborative digital workspace for drawing and writing, designed for instant accessibility and real-time collaboration. Users can create and share canvases via unique codes without requiring authentication. The application features an attractive landing page with two entry options: new users enter their name to receive a unique 6-character canvas code, while existing users can enter a code to join shared canvases. The workspace provides a rich set of drawing tools including pens, shapes, text, and image insertion, with full undo/redo support, comprehensive keyboard shortcuts, and export capabilities. The project aims to provide a highly performant and intuitive drawing experience with robust collaboration features, offering a competitive solution in the digital whiteboard market.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite.

**UI Component Library**: Shadcn UI (New York style) built on Radix UI primitives with Tailwind CSS, following a Material Design-inspired approach.

**Canvas Rendering**: Fabric.js for core canvas manipulation, supporting drawing tools, shapes, text, image insertion, object manipulation, and undo/redo.

**State Management**: React Query for server state, local React state for UI, and custom hooks for WebSocket-based real-time features.

**Routing**: Wouter for client-side routing (`/` for landing, `/:canvasCode` for workspace).

**Landing Page**: Features gradient background, "Start Drawing" for new users, "Join Canvas" for existing users, demo sections, and canvas code validation.

**Design System**: Custom CSS variables with light/dark mode support using HSL color values and Tailwind's spacing scale.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Structure**: RESTful API for canvas CRUD operations.

**Storage Layer**: Abstracted `IStorage` interface with an initial in-memory (`MemStorage`) implementation, designed for easy migration to persistent database storage.

**Real-time Collaboration**: WebSocket server for user presence, cursor broadcasting, canvas operation synchronization with timestamp propagation, and user notifications. Features auto-reconnect with exponential backoff and action queuing.

### Data Models

**Canvas Schema**: Drizzle ORM defines `id`, `name`, `code`, `canvasData` (JSON Fabric.js state), `createdAt`, and `modifiedAt`.

### Key Architectural Decisions

**Canvas State Management**: Canvas data serialized to JSON for storage. Auto-save with debouncing. Undo/redo uses in-memory snapshots. Operations broadcast via WebSocket for real-time sync.

**Code Generation**: Client-side generation of 6-character alphanumeric codes for canvas sharing.

**Session Management**: No authentication required. Sessions can be handled via cookies.

**Export Functionality**: Client-side PNG (Canvas.toDataURL) and PDF (jsPDF) exports with options for area, resolution, and background.

**Image Handling**: Client-side processing for drag-and-drop images (PNG, JPG, JPEG, GIF, SVG) up to 10MB, converted to Fabric.js objects.

**Collaboration Model**: Optimistic updates, last-action-wins conflict resolution via per-object timestamp tracking, server-propagated timestamps, user name tracking, active tool broadcasting, color-coded user identification, cursor tracking, and an action queue for handling disconnections.

## External Dependencies

### Core Dependencies

**Database**: PostgreSQL (via Drizzle ORM and @neondatabase/serverless driver).

**ORM & Schema**: Drizzle ORM for type-safe queries, Drizzle Zod for schema validation, drizzle-kit for migrations.

**UI Libraries**: Radix UI, Tailwind CSS, Lucide React, Class Variance Authority (CVA).

**Canvas & Graphics**: Fabric.js, jsPDF.

**Real-time Communication**: WebSocket (ws library).

**Development Tools**: Vite, TypeScript, ESBuild, Replit-specific plugins.

**Session Storage**: connect-pg-simple (configured for future use).

### API Integrations

None currently.

### Font Resources

Google Fonts: Inter, JetBrains Mono (loaded via CDN).
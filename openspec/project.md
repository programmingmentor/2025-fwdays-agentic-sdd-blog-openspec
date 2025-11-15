# Project Context

## Purpose

A statically generated blog application built with Next.js, Markdown, and TypeScript. The project demonstrates Next.js Static Site Generation (SSG) capabilities using Markdown files as the content source. Blog posts are stored as Markdown files with front matter metadata, which are processed at build time to generate static HTML pages.

## Tech Stack

- **Framework**: Next.js 16.0.3 (App Router) with Turbopack
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5.5.2 (strict mode enabled)
- **Styling**: Tailwind CSS 3.4.4 with PostCSS and Autoprefixer
- **Content Processing**:
  - `gray-matter` for parsing Markdown front matter
  - `remark` and `remark-html` for Markdown to HTML conversion
- **Utilities**:
  - `date-fns` for date formatting
  - `classnames` for conditional CSS classes
- **Development**: Node.js (Windows-compatible commands)

## Project Conventions

### Code Style

- **TypeScript**: Strict mode enabled, all components and functions are typed
- **Component Naming**: PascalCase for components (e.g., `HeroPost`, `CoverImage`)
- **File Naming**: kebab-case for files (e.g., `hero-post.tsx`, `cover-image.tsx`)
- **Type Definitions**: Separate interfaces/types in `src/interfaces/` directory
- **Path Aliases**: Use `@/*` alias for imports from `src/` directory (e.g., `@/app/_components`, `@/lib/api`)
- **Component Organization**: Components stored in `src/app/_components/` (underscore prefix indicates private/internal components)
- **Props**: Define props using TypeScript `type` or `interface` with descriptive names (e.g., `type Props = { ... }`)
- **Exports**: Use named exports for components (e.g., `export function HeroPost(...)`)
- **CSS Modules**: Use CSS modules for component-specific styles (e.g., `markdown-styles.module.css`)

### Architecture Patterns

- **App Router**: Uses Next.js 16 App Router architecture with `src/app/` directory structure
- **Static Site Generation (SSG)**: All pages are statically generated at build time
- **Server Components**: Default to Server Components (no "use client" directives unless needed)
- **File-based Routing**: Dynamic routes using `[slug]` folder structure (e.g., `src/app/posts/[slug]/page.tsx`)
- **Component Composition**: Reusable components composed together (e.g., `HeroPost` uses `CoverImage`, `Avatar`, `DateFormatter`)
- **Data Fetching**: Posts loaded synchronously using `getAllPosts()` and `getPostBySlug()` from `src/lib/api.ts`
- **Dark Mode**: Class-based dark mode support using Tailwind's `dark:` prefix and `darkMode: "class"` configuration

### Testing Strategy

- Testing infrastructure not currently configured
- No test files present in the codebase
- Consider adding tests for:
  - Post data fetching and parsing
  - Component rendering
  - Markdown processing
  - Date formatting utilities

### Git Workflow

- Git workflow conventions not explicitly documented
- Standard Git Bash terminal on Windows 11
- Working tree should remain clean during development

## Domain Context

- **Blog Posts**: Stored as Markdown files in `_posts/` directory with front matter metadata
- **Post Structure**: Each post includes:
  - `title`: Post title
  - `date`: Publication date (string format)
  - `coverImage`: Path to cover image
  - `author`: Author object with `name` and `picture`
  - `excerpt`: Short description/preview text
  - `ogImage`: Open Graph image metadata
  - `content`: Markdown content body
  - `preview`: Optional boolean flag
- **Authors**: Defined with `name` and `picture` (image path)
- **Cover Images**: Stored in `public/assets/blog/[post-slug]/cover.jpg`
- **Author Images**: Stored in `public/assets/blog/authors/[name].jpeg`
- **Post Sorting**: Posts sorted by date in descending order (newest first)
- **Slug Generation**: Post slugs derived from Markdown filename (without `.md` extension)

## Important Constraints

- **Static Generation Only**: All pages must be statically generatable (no dynamic server-side rendering)
- **Markdown as Source**: Content must be stored as Markdown files (not database or CMS)
- **Build-time Processing**: All Markdown processing happens at build time, not runtime
- **Windows Compatibility**: All commands and file paths must be Windows-compatible (Git Bash)
- **Next.js 16**: Uses App Router conventions (not Pages Router)
- **TypeScript Strict Mode**: All code must pass strict TypeScript checks

## External Dependencies

- **No External APIs**: All data is file-based (Markdown files)
- **No CMS Integration**: Content is managed through Markdown files in the repository
- **No Database**: No database dependencies; all data is static files
- **Vercel Deployment**: Optimized for Vercel deployment (as mentioned in README)

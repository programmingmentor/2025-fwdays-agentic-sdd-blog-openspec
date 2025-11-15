# Design: Blog Search Implementation

## Context

The blog is a statically generated Next.js application using Markdown files as the content source. All posts are loaded at build time and stored in memory. The application uses the App Router architecture with Server Components as the default.

## Goals / Non-Goals

### Goals
- Provide fast, client-side search without external dependencies
- Maintain static site generation (SSG) compatibility
- Ensure search is accessible and keyboard-navigable
- Support searching post titles and excerpts
- Display results in a familiar blog post preview format

### Non-Goals
- Full-text content search (title + excerpt only)
- Server-side search API
- Search analytics or history
- Advanced filters (date, author, tags)
- Autocomplete or search suggestions
- Fuzzy matching or typo tolerance

## Decisions

### Decision: Client-Side Search Implementation
**Rationale**: 
- Posts are already loaded at build time and available as static data
- Client-side search avoids server costs and maintains SSG benefits
- With <200 posts expected, client-side performance is acceptable
- Simpler architecture with no external dependencies

**Alternatives considered**:
- Server-side API route: Adds complexity, requires runtime server, breaks pure SSG
- External search service (Algolia, etc.): Adds cost and external dependency
- Build-time search index: More complex, similar performance for small datasets

### Decision: Header-Based Search UI
**Rationale**:
- Standard pattern users expect
- Accessible from all pages
- Minimal UI disruption
- Works well on mobile with responsive design

**Alternatives considered**:
- Dedicated search page: Requires navigation, less discoverable
- Modal overlay: More complex state management, may conflict with theme switching

### Decision: Submit-Button Search (Not Real-Time)
**Rationale**:
- Simpler implementation and state management
- Better performance (avoids re-rendering on every keystroke)
- More predictable behavior for users
- Works better with keyboard navigation (Enter key)

**Alternatives considered**:
- Real-time search-as-you-type: More complex, potential performance issues with many posts

### Decision: Case-Insensitive Partial Matching
**Rationale**:
- Better user experience (users don't need to match case)
- Partial matching allows finding posts with long titles
- Standard expectation for search functionality

**Implementation**: Use JavaScript `toLowerCase()` and `includes()` for matching

### Decision: Empty Query Shows No Results
**Rationale**:
- Prevents accidental display of all posts
- Clearer user feedback
- Simpler state management

**Alternatives considered**:
- Show all posts: Could be overwhelming, less clear intent

### Decision: Results Ordered by Date (Newest First)
**Rationale**:
- Consistent with existing blog post ordering
- Users typically want recent content first
- Simpler implementation (no relevance scoring needed)

**Alternatives considered**:
- Relevance-based ordering: More complex, requires scoring algorithm
- Alphabetical: Less useful for blog content

### Decision: URL-Based Search State (`/search?q=query`)
**Rationale**:
- Shareable search URLs
- Browser back/forward navigation works
- Can bookmark search results
- Standard web pattern

**Implementation**: Use Next.js App Router with searchParams

## Technical Approach

### Architecture
1. **Search Input Component**: Client component in header with form submission
2. **Search Results Page**: Server component at `/search` route using URL searchParams
3. **Search Function**: Pure function in `src/lib/api.ts` that filters posts array
4. **Post Data**: Reuse existing `getAllPosts()` function

### Component Structure
```
src/app/_components/
  ├── search-input.tsx      # Client component for search form
  └── search-results.tsx    # Server component for displaying results

src/app/search/
  └── page.tsx              # Search results page route

src/lib/
  └── api.ts                # Add searchPosts(query: string) function
```

### Search Algorithm
```typescript
function searchPosts(query: string, posts: Post[]): Post[] {
  if (!query.trim()) return [];
  
  const lowerQuery = query.toLowerCase().trim();
  return posts.filter(post => 
    post.title.toLowerCase().includes(lowerQuery) ||
    post.excerpt.toLowerCase().includes(lowerQuery)
  );
}
```

### Performance Considerations
- Search runs client-side on already-loaded data (no network requests)
- Filter operation is O(n) where n = number of posts (<200 expected)
- Results rendering uses existing PostPreview component (proven pattern)
- No debouncing needed (submit-button approach)

## Risks / Trade-offs

### Risk: Performance with Many Posts
**Mitigation**: Current scale (<200 posts) is well within client-side limits. If scaling beyond 500 posts, consider build-time indexing or server-side search.

### Risk: Search Quality Without Full-Text
**Mitigation**: Title + excerpt covers most use cases. Full-text search can be added later if needed.

### Trade-off: No Real-Time Search
**Acceptable**: Submit-button approach is simpler and sufficient for blog use case.

## Migration Plan

1. Add search components without removing existing functionality
2. Search is additive feature, no breaking changes
3. Existing post display and navigation remain unchanged
4. No data migration needed (uses existing post data)

## Open Questions

- Should search support multiple words (AND/OR logic)? **Decision**: Simple partial matching (all words must appear somewhere in title/excerpt)
- Should special characters be handled specially? **Decision**: Treat as literal characters, filter out only whitespace
- Should there be a minimum query length? **Decision**: No minimum, but empty queries show no results


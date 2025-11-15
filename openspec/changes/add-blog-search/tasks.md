## 1. Search Functionality Implementation

- [ ] 1.1 Create search utility function in `src/lib/api.ts`
  - [ ] Add `searchPosts(query: string, posts: Post[]): Post[]` function
  - [ ] Implement case-insensitive partial matching for title and excerpt
  - [ ] Handle empty query (return empty array)
  - [ ] Ensure function is pure and testable

- [ ] 1.2 Create search input component `src/app/_components/search-input.tsx`
  - [ ] Create client component with "use client" directive
  - [ ] Implement search form with text input and submit button
  - [ ] Add keyboard navigation support (Enter to submit)
  - [ ] Style with Tailwind CSS matching existing design
  - [ ] Make component responsive for mobile devices
  - [ ] Add proper ARIA labels for accessibility

- [ ] 1.3 Update header component to include search input
  - [ ] Import and integrate SearchInput component into `src/app/_components/header.tsx`
  - [ ] Position search input appropriately in header layout
  - [ ] Ensure header remains responsive with search added

- [ ] 1.4 Create search results page `src/app/search/page.tsx`
  - [ ] Create Server Component route at `/search`
  - [ ] Read search query from URL searchParams (`?q=query`)
  - [ ] Call `getAllPosts()` to get all posts
  - [ ] Call `searchPosts()` to filter posts
  - [ ] Display results or "No results found" message
  - [ ] Preserve search query in page URL for shareability

- [ ] 1.5 Create search results display component `src/app/_components/search-results.tsx`
  - [ ] Create component to display search results list
  - [ ] Reuse existing PostPreview component for result items
  - [ ] Display "No results found" message when array is empty
  - [ ] Show result count if desired
  - [ ] Style with Tailwind CSS matching existing post list styles

- [ ] 1.6 Integrate search results component into search page
  - [ ] Import SearchResults component into search page
  - [ ] Pass filtered posts to SearchResults component
  - [ ] Ensure proper layout and spacing

## 2. Navigation and URL Handling

- [ ] 2.1 Implement search form submission navigation
  - [ ] Update SearchInput to navigate to `/search?q={query}` on submit
  - [ ] Use Next.js router for client-side navigation
  - [ ] Ensure query is URL-encoded properly

- [ ] 2.2 Handle search query in URL
  - [ ] Ensure search page reads query from searchParams correctly
  - [ ] Handle missing or empty query parameter
  - [ ] Update search input to display current query from URL

## 3. Styling and Responsive Design

- [ ] 3.1 Style search input for desktop
  - [ ] Match existing blog design system
  - [ ] Ensure proper spacing and alignment in header
  - [ ] Add hover and focus states

- [ ] 3.2 Style search input for mobile
  - [ ] Ensure search input is usable on small screens
  - [ ] Test on mobile viewport sizes
  - [ ] Adjust sizing and spacing as needed

- [ ] 3.3 Style search results page
  - [ ] Match existing blog page layouts
  - [ ] Ensure results are readable and well-spaced
  - [ ] Add appropriate loading/empty states styling

## 4. Testing and Validation

- [ ] 4.1 Test search functionality
  - [ ] Test searching by post title (exact match)
  - [ ] Test searching by post title (partial match)
  - [ ] Test searching by post excerpt
  - [ ] Test case-insensitive matching
  - [ ] Test empty query handling
  - [ ] Test special characters in query

- [ ] 4.2 Test search UI
  - [ ] Test search input visibility on all pages
  - [ ] Test keyboard navigation to search input
  - [ ] Test Enter key submission
  - [ ] Test query preservation after search

- [ ] 4.3 Test search results
  - [ ] Verify all result items show title and excerpt
  - [ ] Verify clicking results navigates to post page
  - [ ] Verify "No results found" message appears appropriately
  - [ ] Verify results ordering (newest first)

- [ ] 4.4 Test responsive design
  - [ ] Test search interface on mobile viewport
  - [ ] Test search results display on mobile
  - [ ] Verify touch interactions work correctly

- [ ] 4.5 Test performance
  - [ ] Verify search completes within 500ms for typical queries
  - [ ] Test with multiple posts (if available)
  - [ ] Verify no noticeable lag or jank

- [ ] 4.6 Test accessibility
  - [ ] Verify keyboard navigation works
  - [ ] Verify screen reader compatibility (if possible)
  - [ ] Verify ARIA labels are present and correct

## 5. Documentation and Cleanup

- [ ] 5.1 Verify TypeScript types
  - [ ] Ensure all components have proper TypeScript types
  - [ ] Fix any TypeScript compilation errors
  - [ ] Ensure strict mode compliance

- [ ] 5.2 Code cleanup
  - [ ] Remove any console.log statements
  - [ ] Remove unused imports
  - [ ] Ensure consistent code style

- [ ] 5.3 Verify build
  - [ ] Run `npm run build` to ensure static generation works
  - [ ] Verify no build errors or warnings
  - [ ] Verify search page is statically generated correctly


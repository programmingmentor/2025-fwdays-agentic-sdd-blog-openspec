# Change: Fix Theme Hydration Error

## Why

The application currently produces a React hydration error because the `data-mode` attribute is set on the `<html>` element by client-side JavaScript after the initial server render. The server renders `<html>` without this attribute, but the client-side theme switcher script immediately adds `data-mode="light"` (or other values), causing React to detect a mismatch between server-rendered HTML and client-rendered HTML.

This hydration error:
- Produces console warnings in development
- Can cause visual glitches during hydration
- Violates React's hydration requirements for SSR/SSG applications
- May impact performance and user experience

## What Changes

- Add `suppressHydrationWarning` prop to the `<html>` element in `src/app/layout.tsx` to suppress the hydration warning for the `data-mode` attribute
- Ensure theme switching functionality continues to work correctly without hydration errors
- Maintain the existing FOUC (Flash of Unstyled Content) prevention mechanism

## Impact

- **Affected specs**: `framework` capability (adds requirement for hydration error prevention)
- **Affected code**: 
  - `src/app/layout.tsx` (add suppressHydrationWarning to html element)
  - No changes needed to `src/app/_components/theme-switcher.tsx` (client-side script remains unchanged)
- **User-visible**: Eliminates console errors in development, improves hydration reliability
- **Breaking changes**: None


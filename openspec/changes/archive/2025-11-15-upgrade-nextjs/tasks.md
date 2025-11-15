## 1. Pre-Upgrade Preparation
- [x] 1.1 Review Next.js 16 migration guide and breaking changes documentation
- [x] 1.2 Check compatibility of current dependencies with Next.js 16
- [x] 1.3 Create a backup branch for rollback if needed
- [x] 1.4 Document current application behavior for regression testing

## 2. Dependency Updates
- [x] 2.1 Update Next.js to version 16.0.3 in `package.json`
- [x] 2.2 Update React and React DOM to compatible versions
- [x] 2.3 Update `@types/react` and `@types/react-dom` if needed
- [x] 2.4 Run `npm install` to update dependencies

## 3. Automated Migration
- [x] 3.1 Run Next.js codemod: `npx @next/codemod@latest upgrade latest`
- [x] 3.2 Review and verify automated changes
- [x] 3.3 Fix any issues introduced by codemod

## 4. Manual Code Updates
- [x] 4.1 Review all Next.js-specific code for breaking changes
- [x] 4.2 Update App Router code if API changes detected
- [x] 4.3 Update component code for React 19 compatibility
- [x] 4.4 Update TypeScript configurations if needed
- [x] 4.5 Fix any TypeScript errors introduced by the upgrade

## 5. Testing and Validation
- [x] 5.1 Run `npm run build` to verify build succeeds
- [x] 5.2 Run `npm run dev` to verify development server works
- [x] 5.3 Test all pages and routes for functionality
- [x] 5.4 Test static site generation (SSG) functionality
- [x] 5.5 Verify Markdown processing still works correctly
- [x] 5.6 Test dark mode theme switching
- [x] 5.7 Verify all components render correctly

## 6. Documentation Updates
- [x] 6.1 Update `openspec/project.md` with new Next.js version
- [x] 6.2 Update any version-specific documentation
- [x] 6.3 Document any breaking changes encountered and resolutions

## 7. Final Validation
- [x] 7.1 Run OpenSpec validation: `openspec validate upgrade-nextjs --strict`
- [x] 7.2 Ensure all tests pass (if test suite exists)
- [x] 7.3 Verify no console errors or warnings in development mode


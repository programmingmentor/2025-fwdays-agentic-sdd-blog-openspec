## 1. Pre-Upgrade Preparation
- [ ] 1.1 Review Next.js 16 migration guide and breaking changes documentation
- [ ] 1.2 Check compatibility of current dependencies with Next.js 16
- [ ] 1.3 Create a backup branch for rollback if needed
- [ ] 1.4 Document current application behavior for regression testing

## 2. Dependency Updates
- [ ] 2.1 Update Next.js to version 16.0.3 in `package.json`
- [ ] 2.2 Update React and React DOM to compatible versions
- [ ] 2.3 Update `@types/react` and `@types/react-dom` if needed
- [ ] 2.4 Run `npm install` to update dependencies

## 3. Automated Migration
- [ ] 3.1 Run Next.js codemod: `npx @next/codemod@latest upgrade latest`
- [ ] 3.2 Review and verify automated changes
- [ ] 3.3 Fix any issues introduced by codemod

## 4. Manual Code Updates
- [ ] 4.1 Review all Next.js-specific code for breaking changes
- [ ] 4.2 Update App Router code if API changes detected
- [ ] 4.3 Update component code for React 19 compatibility
- [ ] 4.4 Update TypeScript configurations if needed
- [ ] 4.5 Fix any TypeScript errors introduced by the upgrade

## 5. Testing and Validation
- [ ] 5.1 Run `npm run build` to verify build succeeds
- [ ] 5.2 Run `npm run dev` to verify development server works
- [ ] 5.3 Test all pages and routes for functionality
- [ ] 5.4 Test static site generation (SSG) functionality
- [ ] 5.5 Verify Markdown processing still works correctly
- [ ] 5.6 Test dark mode theme switching
- [ ] 5.7 Verify all components render correctly

## 6. Documentation Updates
- [ ] 6.1 Update `openspec/project.md` with new Next.js version
- [ ] 6.2 Update any version-specific documentation
- [ ] 6.3 Document any breaking changes encountered and resolutions

## 7. Final Validation
- [ ] 7.1 Run OpenSpec validation: `openspec validate upgrade-nextjs --strict`
- [ ] 7.2 Ensure all tests pass (if test suite exists)
- [ ] 7.3 Verify no console errors or warnings in development mode


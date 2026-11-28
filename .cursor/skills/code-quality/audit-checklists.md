## 2. First Understand the Project

Before reviewing individual files, build an understanding of the entire project.

Inspect:

- Project directory structure
- Framework, language, and framework version
- Package manager and installed dependencies
- Application entry points
- Routing architecture and route definitions
- Layouts, templates, and shared UI
- Component organization and composition
- State management approach
- Data-fetching and API integration patterns
- Styling architecture and design system
- Form handling and validation
- Authentication and authorization flows, where applicable
- Error handling and loading-state architecture
- Environment configuration
- Existing scripts for linting, formatting, testing, type checking, and building

Read the relevant configuration files, package scripts, and architectural entry points.

Build a route inventory from the actual application.

Inspect every existing route and its associated implementation. Include nested routes, dynamic routes, layouts, loading states, error boundaries, and not-found handling where applicable.

Do not invent routes or assume that every route has the same structure.

Understand how the user moves through the application and how individual pages depend on shared components, state, APIs, and navigation.

---

## 3. Architecture & Component Design Audit

Review the component architecture as a senior frontend engineer.

Evaluate:

- Whether components have clear and appropriate responsibilities.
- Whether components are unnecessarily large or deeply nested.
- Whether business logic is incorrectly mixed with presentation logic.
- Whether component boundaries make sense.
- Whether shared components are genuinely reusable.
- Whether abstractions are useful or introduce unnecessary complexity.
- Whether props are excessive, redundant, poorly typed, or misleading.
- Whether component APIs are predictable and consistent.
- Whether components are tightly coupled to unrelated parts of the application.
- Whether state is owned at the correct level.
- Whether logic is duplicated across components.
- Whether existing hooks and utilities are appropriately designed.
- Whether the same functionality has been implemented differently in multiple places.
- Whether components are rendering more frequently than necessary.
- Whether there are circular dependencies or problematic import patterns.

Pay particular attention to:

- Components that have grown into mini-applications.
- Excessive prop drilling or unnecessary global state.
- Over-engineered abstractions.
- Abstractions that exist only to wrap another component without adding meaningful value.
- Duplicated conditional rendering.
- Components with unrelated responsibilities.
- Hooks that hide too much behavior or create unexpected side effects.

Do not recommend splitting every large component automatically. Evaluate its actual responsibilities and complexity.

---

## 4. Logic & Functional Correctness Audit

This is one of the most important parts of the audit.

Do not stop at checking whether components render. Trace actual application behavior.

For every important page and user flow, evaluate:

- Does the implementation make logical sense?
- Does the UI accurately represent the underlying application state?
- Are the expected user interactions implemented correctly?
- Are state transitions valid?
- Are conditional branches correct?
- Are edge cases handled?
- Can the UI enter an impossible or inconsistent state?
- Can multiple actions conflict with one another?
- Does the application behave correctly when data is empty, missing, delayed, malformed, or unavailable?
- Do navigation and browser history behave as expected?
- Are success and failure states handled correctly?

Review the following carefully:

### State management

- Incorrect or duplicated state.
- Derived state being stored unnecessarily.
- State synchronization problems.
- Stale closures and stale state.
- Incorrect effect dependencies.
- Race conditions between asynchronous operations.
- State updates after a component unmounts.
- Unnecessary useEffect usage.
- Effects being used to compensate for an incorrectly designed data flow.
- State that can become inconsistent across components.

### Conditional logic

- Incorrect boolean conditions.
- Reversed conditions.
- Missing branches.
- Unreachable branches.
- Incorrect fallback behavior.
- Overly defensive conditions hiding an underlying problem.
- Incorrect assumptions about null, undefined, empty strings, zero, and false.
- Logic that silently ignores invalid states.

### User interactions

- Buttons and links that do not perform their intended actions.
- Click handlers with unrelated side effects.
- Incorrect event propagation.
- Missing disabled states.
- Duplicate submissions.
- Missing confirmation for destructive actions.
- Inconsistent modal, dropdown, tooltip, and popover behavior.
- Incorrect keyboard interaction.
- Navigation actions that lead to invalid or unexpected destinations.

### Async behavior

- Loading states that never resolve.
- Missing error handling.
- Requests that can be triggered repeatedly.
- Missing cancellation where necessary.
- Race conditions when users navigate or change filters quickly.
- Incorrect optimistic updates.
- Inconsistent UI after failed mutations.
- Missing retry or recovery behavior where appropriate.

Trace the complete flow rather than reviewing isolated functions.

---

## 5. Detect AI-Generated Slop, Patches & Accumulated Technical Debt

**Treat this as a dedicated audit category, not a minor subsection of code quality.**

Look for signs that previous AI-generated changes or rushed fixes have made the codebase unnecessarily complicated or fragile.

Identify patterns such as:

### Patch-over-patch implementations

- Multiple conditional checks added to compensate for one underlying issue.
- Repeated null checks and optional chaining masking incorrect data assumptions.
- setTimeout or artificial delays used to force rendering or interaction order.
- useEffect added to synchronize state that should not require synchronization.
- Additional state variables introduced to fix inconsistencies caused by existing state.
- Duplicate event handlers or fallback handlers.
- Multiple API calls introduced to compensate for incorrect caching or state management.
- Hardcoded values introduced as temporary fixes but left in the application.
- CSS overrides layered on top of previous CSS overrides.
- Multiple competing implementations of the same functionality.

### Unnecessary complexity

- Overly complicated logic for straightforward operations.
- Nested ternaries and deeply nested conditionals.
- Excessive abstraction and unnecessary utility functions.
- Components wrapping other components without meaningful functionality.
- Large amounts of defensive code without a clearly justified failure scenario.
- Generic helpers that are only used once and make the code harder to understand.
- Duplicated constants, magic numbers, and hardcoded configuration.
- Unnecessary useMemo, useCallback, memo, refs, or state.
- Unnecessary dependencies introduced for trivial functionality.

### Poor implementation practices

- `any` or unsafe type assertions used to bypass TypeScript errors.
- `@ts-ignore`, `@ts-nocheck`, ESLint disables, or suppressed warnings without justification.
- Empty catch blocks or swallowed errors.
- Console logs and debugging artifacts.
- Dead code, unused imports, unreachable code, and outdated comments.
- TODO/FIXME markers and incomplete implementations.
- Mock data or placeholder responses accidentally used in application flows.
- Fallbacks that silently conceal failures.
- Duplicate implementations left behind after a refactor.
- Code that works only because of incidental rendering behavior.

### Regression-prone fixes

Check whether a fix introduced for one component or route has negatively affected:

- Other routes using the same shared component.
- Mobile and desktop layouts.
- Loading and error states.
- Form validation.
- State synchronization.
- Navigation.
- Accessibility.
- Existing functionality.

Do not label code as AI-generated merely because it looks unusual. Report the specific engineering problem and explain why the implementation is problematic.

For every suspicious implementation, answer:

1. What is wrong?
2. Why was this approach likely introduced?
3. What underlying problem might it be hiding?
4. What is the simpler or more robust approach?
5. What could break if it remains unchanged?

---

## 6. React / Framework Best Practices

Detect the actual framework and version first. Apply best practices appropriate to the version and architecture actually being used.

For React-based projects, evaluate:

- Component lifecycle and rendering behavior.
- Hooks usage and dependency correctness.
- State ownership and data flow.
- Controlled versus uncontrolled components.
- Key stability in lists.
- Component memoization and unnecessary rerenders.
- Context usage and provider placement.
- Error boundaries.
- Suspense and lazy loading where applicable.
- Event-handler stability where it matters.
- Server/client boundaries where applicable.

If this is a Next.js project, additionally inspect the relevant App Router or Pages Router conventions:

- Server versus Client Component boundaries.
- Unnecessary `"use client"` directives.
- Server-side versus client-side data fetching.
- Incorrect usage of server-only functionality in client code.
- Route handlers and API boundaries, where applicable.
- Metadata and SEO implementation.
- Loading, error, and not-found conventions.
- Dynamic route handling.
- Caching and revalidation decisions.
- Image optimization.
- Font loading.
- Bundle composition and client-side JavaScript.
- Middleware or proxy behavior, depending on the framework version.

Do not blindly recommend converting everything into Server Components or moving everything to the client. Evaluate the actual requirements of each implementation.

For non-React projects, apply the equivalent framework-specific checks.

---

## 7. UI, UX & Design Consistency Audit

Inspect the actual implementation across all routes and responsive breakpoints.

Review:

- Consistency of spacing, typography, colors, borders, and shadows.
- Alignment and visual hierarchy.
- Responsive behavior across mobile, tablet, and desktop.
- Overflow, clipping, and unintended horizontal scrolling.
- Content readability.
- Grid and flex layouts.
- Image sizing and aspect ratios.
- Empty states.
- Loading states and skeletons.
- Error states.
- Disabled and active states.
- Hover, focus, and interaction states.
- Modal and overlay behavior.
- Long content and unusual data lengths.
- Visual consistency across shared components.

Check whether the UI communicates the correct state to the user.

For example:
- Does a disabled-looking control actually remain interactive?
- Does a success message appear before the operation succeeds?
- Does a loading indicator disappear when an operation fails?
- Does an empty state distinguish between no data and failed data fetching?
- Does a button look actionable when no action is implemented?

Do not suggest arbitrary visual redesigns. Identify concrete usability or consistency problems.

---

## 8. Accessibility Audit

Evaluate accessibility using WCAG-oriented practices appropriate to the application.

Inspect:

- Semantic HTML.
- Heading hierarchy.
- Accessible names and labels.
- Form labels and error messages.
- Keyboard navigation.
- Focus visibility and management.
- Modal focus trapping and restoration.
- ARIA usage and incorrect ARIA attributes.
- Button versus anchor semantics.
- Color contrast.
- Screen-reader compatibility.
- Alternative text for meaningful images.
- Interactive elements that lack keyboard support.
- Dynamic content announcements.
- Reduced-motion preferences where relevant.

Avoid adding ARIA attributes where native HTML already provides the correct semantics.

---

## 9. Performance Audit

Identify actual and likely performance bottlenecks.

Inspect:

- Unnecessary component rerenders.
- Expensive computations during rendering.
- Large client-side bundles.
- Unnecessary dependencies.
- Duplicate requests.
- Waterfall data fetching.
- Inefficient list rendering.
- Large or unoptimized images.
- Excessive DOM complexity.
- Unnecessary event listeners.
- Missing cleanup for subscriptions and observers.
- Memory leaks.
- Excessive client-side JavaScript.
- Incorrect caching or repeated data fetching.
- Poor loading strategies.

Do not recommend memoization everywhere.

For each finding, explain the expected impact and whether it is measurable or only a potential concern.

---

## 10. Forms, API Integration & Data Handling

Inspect forms and external data interactions where applicable.

Check:

- Validation at the appropriate boundary.
- Correct input types and constraints.
- Client-side validation versus server-side validation assumptions.
- Duplicate submission prevention.
- Request and response typing.
- Handling of unexpected API responses.
- Error mapping and user-facing messages.
- Loading and disabled states.
- Data normalization.
- Handling of null and optional fields.
- Pagination, sorting, filtering, and search logic.
- Request cancellation and race conditions.
- Authentication-dependent UI behavior.
- Token and sensitive data exposure.
- Trust boundaries between client and server.

Never treat client-side validation as a security boundary.

Where backend behavior cannot be verified from the frontend codebase, explicitly mark it as requiring backend verification instead of assuming it is implemented correctly.

---

## 11. Security & Production Concerns

Review frontend-specific security risks, including:

- Exposed secrets or credentials.
- Sensitive values placed in public environment variables.
- Unsafe HTML rendering and XSS risks.
- Unsafe URL handling.
- Untrusted input rendered into the DOM.
- Insecure storage of authentication tokens or sensitive data.
- Missing authorization-aware UI handling.
- Sensitive information in logs.
- Unsafe redirects.
- Overly permissive external resource usage.
- Third-party scripts and dependencies.
- Insecure assumptions about client-supplied data.

Also review production configuration:

- Environment variable handling.
- Development-only code leaking into production.
- Missing error boundaries or recovery paths.
- Broken asset paths.
- Incorrect base paths.
- Build configuration issues.
- Deployment assumptions.
- Missing production logging or monitoring integration where relevant.

Do not claim that frontend authorization protects backend resources.

---

## 12. TypeScript, Code Standards & Maintainability

Evaluate:

- Type correctness.
- Avoidance of unnecessary `any`.
- Proper handling of unknown data.
- Reusable and accurate domain types.
- Interface and type duplication.
- Type assertions hiding invalid assumptions.
- Function signatures and return types.
- Naming consistency.
- File and folder organization.
- Import consistency.
- Dependency boundaries.
- Circular imports.
- Dead code.
- Documentation accuracy.

Avoid unnecessary type gymnastics. Prefer readable and maintainable implementations over overly clever types.

---

## 13. Run Existing Quality Checks

After understanding the project, inspect available package scripts and configuration.

Run the relevant checks that are safe to execute:

- Linting.
- Type checking.
- Unit tests.
- Integration tests.
- Existing end-to-end tests.
- Production build.
- Formatting checks, if configured.

Use the scripts and package manager already established by the project.

Do not install dependencies or change configurations just to make a check pass.

Do not run destructive scripts, database migrations, or commands that could alter application data.

For every command, report:

- Command executed.
- Whether it passed or failed.
- Important warnings.
- Relevant errors.
- Whether the check could not be run and why.

A successful build does not mean the application is production-ready.

---

## 14. Testing & Regression Coverage

Assess whether existing tests cover meaningful behavior.

Identify:

- Critical user flows without tests.
- Components with complex logic but no meaningful coverage.
- Missing edge-case tests.
- Missing error-state tests.
- Tests that only verify implementation details.
- Brittle snapshots.
- Mocking that conceals integration issues.
- Missing regression tests for shared components.
- Missing coverage for responsive or accessibility-critical interactions.

Recommend tests based on actual application risks.

Do not inflate coverage through trivial tests that provide little confidence.

---

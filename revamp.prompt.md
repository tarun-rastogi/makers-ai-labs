# Task: Redesign the Entire Existing Website Inspired by Dataiku

Act as a **Senior Frontend Engineer with strong UI/UX implementation, design-system, and frontend architecture experience.**

I want to redesign my existing website using the layout, section hierarchy, visual rhythm, and composition of this reference website:

**Reference:** https://www.dataiku.com/

The goal is to recreate its overall design language and frontend structure using my website's existing:
- Brand identity and color palette.
- Typography and fonts.
- Logo, illustrations, and available assets.
- Existing website content and messaging.
- Frontend framework and architecture.

This is a structural and visual reference, NOT a request to copy Dataiku's branding, source code, text, images, logos, or proprietary assets.

# Phase 1 — Understand the Existing Project

Before writing any code, inspect the entire relevant frontend project.

1. Identify the framework, rendering approach, routing system, styling solution, and component architecture.
2. Identify all existing public-facing routes and their corresponding page components.
3. Inspect navigation menus, dropdowns, internal links, and footer links to discover how existing pages are connected.
4. Inspect existing global styles, CSS variables, Tailwind configuration, theme definitions, typography, and design tokens.
5. Identify the existing color palette. Reuse it instead of introducing a new color scheme.
6. Locate existing logos, illustrations, icons, photographs, and other reusable assets.
7. Understand existing page content and determine which content belongs on each page.

Do not blindly replace the existing implementation. Work within the current architecture and preserve existing functionality.

# Phase 2 — Existing Route Discovery and Page Mapping

This task covers the **existing website, including its homepage and all existing public-facing subpages.**

My existing project is the ONLY source of truth for route discovery.

Dataiku is strictly a visual and structural reference. Do not use its sitemap, navigation, URL structure, or page names to determine which pages my website should have.

### Route discovery

Before implementation:

1. Inspect the existing routing configuration and identify every route currently implemented in the project.
2. Identify static routes, nested routes, dynamic routes, and their parameters.
3. Inspect navigation menus, dropdowns, footer links, and internal links to understand how existing pages are connected.
4. Identify existing page components and their corresponding routes.
5. Identify pages that are implemented but not linked from the primary navigation.
6. Understand which routes are public-facing and which belong to authenticated application functionality.
7. Map each existing public-facing route to its corresponding page component.

Create an inventory of the discovered routes and their current implementation status.

### Strict route requirements

- Redesign only routes that already exist in my project.
- Do not introduce new routes based on Dataiku's website.
- Do not create About, Pricing, Products, Solutions, Resources, Contact, or any other pages unless corresponding routes already exist in my project.
- Do not invent new URL paths or modify existing URL structures.
- Preserve dynamic route parameters and existing navigation behavior.
- Do not create duplicate pages or conflicting routes.
- If an existing route is incomplete, redesign its existing implementation.
- If an existing route has no meaningful content, retain its route and use searchable TODO placeholders rather than inventing content.
- Preserve existing authenticated routes, dashboards, and application functionality. Do not turn them into marketing pages.
- Do not delete existing routes simply because they are not linked from the primary navigation.

### Reference usage

Dataiku should be used exclusively as a visual and structural reference.

Use its design patterns to improve the presentation of my existing pages, but do not assume that my website needs the same pages, sections, or information architecture.

For each discovered route, determine the appropriate page composition based on:
- Its existing purpose.
- Its existing content.
- Its existing functionality.
- Its position within my website.
- The visual language of the Dataiku reference.

The outcome should be a redesigned version of my existing website, not a recreation of Dataiku's sitemap.

# Phase 3 — Homepage Design

Use Dataiku's homepage as the primary structural reference.

Recreate these structural patterns where relevant:

## 1. Header / Navigation

- Clean, spacious horizontal navigation.
- Brand logo on the left.
- Primary navigation links in the middle.
- Login and prominent CTA actions on the right, where applicable.
- Appropriate dropdown or mega-menu interactions where supported by existing navigation.
- Sticky or fixed behavior where appropriate.
- Reusable header component shared across applicable public pages.

## 2. Hero Section

- Large, prominent headline.
- Supporting description with controlled line length.
- Primary and secondary CTA buttons.
- Large visual/illustration area.
- Strong typography hierarchy and generous whitespace.

## 3. Customer Trust / Social Proof

- Trust-oriented headline.
- Customer logos or brand marks.
- Customer proof points, testimonials, or statistics.
- Horizontally scrollable or carousel-based presentation where appropriate.

## 4. Main Product / Service Showcase

- Introductory section heading.
- Multiple feature sections arranged in alternating text-and-visual layouts.
- Strong headings and concise descriptions.
- Relevant CTAs.
- Visuals, illustrations, screenshots, or product mockups.
- Optional customer-story elements.

## 5. Latest Innovations / Key Offerings

- Section heading.
- Three visually consistent feature or offering cards where appropriate.
- Category labels, headings, descriptions, and CTAs.

## 6. Featured Customer Story / Case Study

- Prominent featured-content layout.
- Large visual area.
- Customer/company information.
- Measurable outcome statistics.
- CTA to explore the full story.

## 7. Key Differentiators / Benefits

- Primary value propositions.
- Distinct pillars where relevant.
- Individual visuals, headings, and descriptions.
- Balanced desktop columns that stack responsively.

## 8. Recognition / Testimonials

- Awards, analyst mentions, recognition, or credibility indicators, if relevant.
- Supporting descriptions.
- Testimonial or quotation layouts.

## 9. Latest Insights / Resources

- Featured article or resource.
- Supporting content cards.
- Consistent thumbnail aspect ratios and typography.

## 10. Final CTA

- Visually distinct closing section.
- Strong heading and supporting description.
- One or two CTA actions.

## 11. Footer

- Multi-column navigation where appropriate.
- Existing product/service links.
- Existing company links.
- Social links.
- Legal and copyright information.
- Reusable footer shared across applicable public pages.

Adapt, combine, or remove sections when actual website content does not justify them. These are design patterns, not mandatory sections.

# Phase 4 — Existing Subpage Redesign

Redesign every applicable existing public-facing subpage identified during Phase 2.

**Do not simply reuse the homepage layout with different text.**

Each subpage should have its own content hierarchy and layout appropriate to its actual purpose while retaining a consistent website-wide design system.

Use Dataiku as a reference for composition, spacing, typography, visual hierarchy, feature presentations, cards, and content organization.

### Page-specific design patterns

The following are reference patterns to help determine the appropriate composition of existing pages. They are NOT instructions to create these pages or routes.

## A. Company / About-type pages

Only apply if an equivalent page already exists.

- Dedicated page hero.
- Company introduction and positioning.
- Mission, vision, or values where existing content supports them.
- Company differentiators.
- Relevant milestones, statistics, or achievements.
- Team or leadership sections where applicable.
- Relevant CTA.

## B. Product overview pages

Only apply if an equivalent page already exists.

- Product-specific hero.
- Product value proposition.
- Key capabilities and features.
- Alternating feature-and-visual sections.
- Benefits and use cases.
- Integrations or ecosystem sections where relevant.
- Customer proof and testimonials.
- Related offerings and final CTA.

## C. Individual product detail pages

Only apply if equivalent routes already exist.

- Product-specific hero and CTA.
- Detailed capabilities.
- Feature breakdowns.
- Visual product demonstrations or mockups.
- Benefits and use cases.
- Relevant case studies.
- FAQs where existing content supports them.
- Related offerings and CTA.

## D. Solutions / Use Case-type pages

Only apply if equivalent pages already exist.

- Dedicated hero.
- Problem statement.
- Proposed solution.
- Workflow or process explanation.
- Key benefits.
- Relevant features.
- Supporting case studies.
- Final CTA.

## E. Pricing-type pages

Only apply if an equivalent page already exists.

- Pricing introduction.
- Pricing tiers or plans, if actual pricing information exists.
- Feature comparison.
- Plan-specific CTA.
- FAQs and supporting information where available.

Never fabricate pricing, discounts, plan names, or commercial claims.

## F. Listing / Resource-type pages

Only apply if equivalent pages already exist.

- Introductory section.
- Featured content.
- Category navigation or filtering where supported.
- Search functionality if it exists in the project.
- Responsive content card grid.
- Pagination or load-more functionality where applicable.

## G. Detail / Article-type pages

Only apply if equivalent pages already exist.

- Page title and introduction.
- Author and publication metadata where available.
- Featured image.
- Readable content layout.
- Table of contents for longer content where appropriate.
- Related content.
- Relevant CTA.

Preserve existing content, metadata, and dynamic route parameters.

## H. Contact / Lead Generation-type pages

Only apply if an equivalent page already exists.

- Contact-oriented hero.
- Contact information.
- Form layout.
- Relevant CTA.
- Existing form validation and submission functionality.

Do not remove working integrations or replace real form submission with decorative UI.

### Subpage implementation requirements

For every existing public-facing route:

1. Create an appropriate page layout.
2. Use the shared design system.
3. Reuse existing shared components wherever appropriate.
4. Ensure the content hierarchy is appropriate to the page's purpose.
5. Use existing content and assets wherever available.
6. Add searchable TODO placeholders for missing content.
7. Ensure all internal links point to valid existing routes.
8. Ensure responsive behavior.
9. Verify the page renders correctly when accessed directly through its URL.

Do not force a page into any of the example patterns if its actual purpose requires a different composition.

# Phase 5 — Missing Content and Asset Management

A critical requirement: **Do not invent website content simply because a section exists in the reference design.**

When existing content or assets are missing, create clearly identifiable, searchable placeholders so I can fill them in later.

Follow this strategy:

| Situation | Expected behavior |
|---|---|
| Content exists | Reuse existing content |
| Content partially exists | Use available content and create placeholders for missing fields |
| Content does not exist | Build the appropriate section with TODO placeholders |
| Image or illustration is missing | Use a neutral visual placeholder |
| Customer logos are missing | Create the logo section structure without inventing brands |
| Testimonials are missing | Create the testimonial layout without fabricated quotations |
| Metrics are missing | Create the metric structure without fabricated numbers |
| Pricing information is missing | Create a suitable structure without invented prices |
| Entire section is irrelevant | Skip it rather than manufacture content |

## TODO naming convention

Use these exact searchable markers:

- `TODO_CONTENT` — Missing text, headings, descriptions, statistics, testimonials, etc.
- `TODO_ASSET` — Missing images, illustrations, logos, screenshots, etc.
- `TODO_LINK` — Missing destination URLs or internal links.
- `TODO_FUNCTIONALITY` — Missing interaction or business logic.

Examples:

```tsx
{/* TODO_CONTENT: HOME_HERO_HEADING */}
{/* TODO_CONTENT: HOME_HERO_DESCRIPTION */}
{/* TODO_ASSET: HOME_HERO_ILLUSTRATION */}

{/* TODO_CONTENT: EXISTING_PAGE_SECTION_HEADING */}
{/* TODO_ASSET: EXISTING_PAGE_FEATURE_IMAGE */}

{/* TODO_CONTENT: EXISTING_PAGE_CUSTOMER_METRICS */}
{/* TODO_CONTENT: EXISTING_PAGE_TESTIMONIAL */}

{/* TODO_LINK: EXISTING_PAGE_PRIMARY_CTA_DESTINATION */}
```

Use identifiers that include the actual existing route or page name rather than assuming specific pages exist.

## Centralize content wherever practical

Prefer centralized, data-driven content structures instead of scattering hardcoded text throughout JSX.

For example:

```ts
export const existingPageContent = {
  hero: {
    heading: "TODO_CONTENT: EXISTING_PAGE_HERO_HEADING",
    description: "TODO_CONTENT: EXISTING_PAGE_HERO_DESCRIPTION",
    primaryCta: "TODO_CONTENT: EXISTING_PAGE_HERO_PRIMARY_CTA",
  },
};
```

Organize content using the existing project's conventions.

Do not introduce a new content architecture, configuration system, or directory structure solely to accommodate placeholders.

### Placeholder rules

- Keep all placeholders valid and compilable.
- Do not leave incomplete JSX or broken imports.
- Add TODO comments or recognizable identifiers that are easy to search globally.
- Do not expose technical TODO markers as actual production website copy.
- Use visually neutral placeholder blocks for missing images.
- Never fabricate customer names, logos, testimonials, metrics, awards, or pricing.
- Clearly distinguish placeholder content from real website content.
- Make replacing placeholders possible without changing the page layout or component architecture.
- Do not allow placeholder content to accidentally appear as published website copy.

At completion, provide a consolidated report of all outstanding TODO markers, grouped by existing route and type.

# Phase 6 — Existing Design System and Component Architecture

**Critical requirement: Follow my existing project's architecture. Do not introduce a new architecture or impose a predefined folder/component structure.**

Before implementation, inspect how the current project organizes and builds its frontend.

### Architecture requirements

1. Follow the existing directory and folder structure.
2. Follow existing component naming conventions.
3. Follow existing component composition and reuse patterns.
4. Follow the existing styling approach and design-system conventions.
5. Reuse existing shared components wherever appropriate.
6. Extend existing components when practical instead of creating unnecessary alternatives.
7. Keep page-specific components within the existing architectural conventions.
8. Follow existing data management, content organization, and state management patterns.
9. Preserve existing routing and layout composition.
10. Do not reorganize unrelated parts of the application.

### Component development

- Build reusable components only when they provide genuine value within the existing architecture.
- Do not introduce components merely because they appear in a generic landing-page architecture.
- Do not create unnecessary abstraction layers.
- Avoid duplicating components that already exist.
- Do not introduce new component categories or folders without a genuine architectural requirement.
- Maintain clear separation between reusable components and page-specific implementations, following the project's existing conventions.
- Keep content separate from layout where this aligns with the existing architecture.

### Design requirements

- Preserve my existing brand color palette.
- Preserve existing typography and fonts.
- Use existing design tokens and global styles.
- Maintain consistent spacing, sizing, border radii, and shadows.
- Maintain visual consistency across all existing pages.
- Use Dataiku as the visual reference for layout composition and hierarchy.
- Avoid generic AI-generated landing-page aesthetics.

### Code quality

- Reuse existing dependencies and utilities.
- Do not introduce new libraries unless genuinely necessary.
- Avoid duplicated CSS, excessive specificity, and unnecessary `!important` declarations.
- Use semantic HTML and accessible markup.
- Preserve existing functionality and integrations.
- Ensure maintainability without unnecessarily increasing architectural complexity.

**The objective is to improve the existing frontend, not rebuild its architecture.**

# Phase 7 — Responsive Behavior

All redesigned pages must work properly across:

- Desktop: 1440px and wider.
- Laptop: 1024px–1366px.
- Tablet: 768px.
- Mobile: 375px and 390px.

Pay particular attention to:

- Navigation collapse and mobile menu behavior.
- Hero text and visual stacking.
- Alternating feature section layouts.
- Responsive card grids.
- Image dimensions and cropping.
- CTA alignment.
- Forms and input layouts.
- Tables and comparison sections.
- Horizontal overflow and accidental layout shifts.

Do not optimize only the homepage while leaving other pages broken on mobile.

# Phase 8 — Interactions and Functionality

Implement meaningful interactions for existing UI elements:

- Navigation dropdowns.
- Mobile navigation.
- CTA links.
- Carousels and horizontally scrollable sections.
- Card links and hover states.
- Tabs and accordions where appropriate.
- Forms and validation.
- Existing search, filtering, and pagination functionality.

Do not create decorative buttons that do nothing.

Do not remove or break existing backend integrations, APIs, authentication, data fetching, form submission, or business logic.

Preserve the existing behavior of the application while improving its presentation.

# Phase 9 — Visual Quality Assurance

Once implementation is complete:

1. Run the application.
2. Open the homepage and all redesigned existing subpages in a browser.
3. Compare the rendered results against the reference's overall design language and visual rhythm.
4. Check desktop and mobile layouts.
5. Check each existing route through direct URL navigation.
6. Verify internal links, navigation menus, and CTAs.
7. Fix spacing inconsistencies, alignment issues, overflowing elements, broken images, and typography problems.
8. Check browser console errors.
9. Run existing lint, type-check, and build commands.
10. Verify existing functionality remains intact.

Do not consider the task complete just because the application compiles.

## Route-by-route QA checklist

Maintain a checklist based exclusively on the actual routes discovered in Phase 2.

For every existing public-facing route, verify:

- [ ] Page renders successfully.
- [ ] Correct URL/path is preserved.
- [ ] Correct shared header and footer.
- [ ] Page-specific layout is implemented.
- [ ] Existing content is preserved.
- [ ] Missing content has searchable TODO markers.
- [ ] No fabricated business information.
- [ ] Responsive layout works.
- [ ] Internal links work.
- [ ] Browser console has no relevant errors.

# Important Constraints

- Do not copy Dataiku's HTML/CSS wholesale.
- Do not use screenshots of Dataiku as backgrounds.
- Do not reuse Dataiku's images, logos, text, illustrations, or brand colors.
- Do not replace existing content with generic placeholder text.
- Do not invent customer stories, testimonials, metrics, prices, or awards.
- Do not create routes or pages inspired by Dataiku.
- Do not arbitrarily change existing URLs.
- Do not create duplicate pages or conflicting routes.
- Do not change the project's framework.
- Do not impose a new component architecture.
- Do not introduce suggested folders or component structures that conflict with the existing project.
- Do not rewrite unrelated application functionality.
- Do not introduce unnecessary dependencies.
- Do not build a separate demo website.
- Do not limit implementation to the homepage.

# Expected Deliverables

Implement the redesign in the existing project.

At completion, provide:

1. **Route inventory:** All discovered existing public-facing routes and their redesign status.
2. **Pages redesigned:** List of all implemented existing pages.
3. **Component architecture:** Existing components reused, extended, or newly introduced, following the project's current architecture.
4. **Files changed:** Files created, modified, or removed.
5. **Missing content report:** All outstanding `TODO_CONTENT`, `TODO_ASSET`, `TODO_LINK`, and `TODO_FUNCTIONALITY` markers grouped by existing route.
6. **Testing results:** Responsive, navigation, browser, lint, type-check, and build results.
7. **Outstanding issues:** Anything that could not be completed because of missing assets, content, or functionality.

**Priority:** Consistent website-wide visual quality, page-specific layout fidelity, preservation of existing functionality, adherence to existing architecture, responsiveness, accessibility, and maintainability.

**Execution strategy:** First inspect and map the existing project. Then implement the visual improvements using the existing design system and component architecture, redesign the homepage and every discovered existing public-facing subpage, handle missing content with searchable TODO placeholders, and finally perform route-by-route visual and functional QA.
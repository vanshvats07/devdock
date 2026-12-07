# Contributing to DevDock

Thank you for considering contributing to **DevDock**! We welcome new developer tools, bug fixes, accessibility improvements, tests, and documentation updates.

## Development Workflow

1. **Fork the repository** on GitHub (`vanshvats07/devdock`).
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/<your-username>/devdock.git
   cd devdock
   npm install
   ```
3. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feat/your-tool-name
   ```
4. **Make your changes** following our architecture and code quality guidelines below.
5. **Run all quality checks** before committing:
   ```bash
   npm test
   npm run typecheck
   npm run lint
   npm run build
   ```
6. **Commit with descriptive messages** and push your branch:
   ```bash
   git push origin feat/your-tool-name
   ```
7. **Open a Pull Request** against `main` using the PR template.

## How to Add a New Tool

DevDock uses a modular architecture backed by a central tool registry. To add a new tool cleanly:

### 1. Create the Pure Utility Module & Tests

Add `src/lib/tools/<tool-id>.ts` with pure, well-typed functions (strict TypeScript, no `any`, no network uploads). Validate inputs and return explicit error states.

Add unit tests in `src/lib/tools/<tool-id>.test.ts` covering:
- Happy-path transformations
- Edge cases (empty input, unicode, boundary values)
- Invalid input / error handling

### 2. Register the Tool

Add an entry to `TOOLS_REGISTRY` in `src/lib/tools/registry.ts`:

- `id`: kebab-case identifier (e.g. `"jwt-decoder"`)
- `name`: display title
- `shortName`: compact sidebar title
- `description`: concise one-sentence summary
- `route`: `/tools/<tool-id>`
- `category`: one of `ToolCategory` (`Formatting`, `Encoding`, `Generators`, `Testing`, `Converters`)
- `icon`: a `ToolIconName` mapped in `src/components/shared/tool-icon.tsx`
- `keywords`: search terms for the directory and `⌘K` command palette

### 3. Build the Tool Workspace Component

Create `src/components/tools/<tool-id>-tool.tsx` as a Client Component (`"use client"`):

- Wrap the UI in `<ToolShell toolId="<tool-id>">` so breadcrumbs, favorites, recent tracking, and header badges are consistent.
- Reuse `<CopyButton />`, `<ErrorBanner />`, `<EmptyState />`, and UI primitives from `src/components/ui/`.
- Provide **Sample** and **Clear** actions where helpful.

### 4. Expose the Next.js Route

Create `src/app/tools/<tool-id>/page.tsx` exporting Next.js `Metadata` (`title`, `description`) and rendering your tool component.

## Code Quality Standards

- **Strict TypeScript:** Avoid `any` and unsafe casts.
- **Privacy First:** Never send user input to external servers or analytics endpoints.
- **Accessibility:** Label form inputs, support keyboard navigation, and preserve visible focus rings.
- **Small, Focused PRs:** Keep PRs scoped to one feature, tool, or fix.

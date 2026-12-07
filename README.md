# DevDock

> **Everything developers need, in one dock.**
> 
🌐 [Live Demo](https://devdock-tawny.vercel.app)

DevDock is a fast, privacy-first, open-source developer productivity workbench built with Next.js App Router, TypeScript, Tailwind CSS, and Vitest. Every utility executes locally inside your browser—no telemetry, no accounts, and no server uploads.

## Features

### Included Developer Tools

1. **JSON Formatter** (`/tools/json-formatter`) — Format (2 spaces, 4 spaces, or tabs), minify, sort keys alphabetically, and validate JSON with line/column syntax feedback.
2. **Base64 Encoder / Decoder** (`/tools/base64`) — Full UTF-8 safe Base64 and Base64URL encoding and decoding with validation and one-click swap.
3. **URL Encoder / Decoder** (`/tools/url-encoder`) — Encode and decode URI components (`encodeURIComponent`) or full URIs (`encodeURI`) with automatic query parameter inspection.
4. **UUID Generator** (`/tools/uuid-generator`) — Generate RFC 4122 v4 UUIDs singly or in bulk (up to 1,000), customize casing/hyphens/braces/quotes/JSON array output, and validate UUIDs.
5. **Regex Tester** (`/tools/regex-tester`) — Live regular expression testing with `g`, `i`, `m`, `s`, `u` flags, highlighted match segments, capture group inspection, and syntax error reporting.
6. **Markdown Editor** (`/tools/markdown-preview`) — GitHub Flavored Markdown editor with formatting toolbar, split/editor/preview views, word & reading-time stats, and `.md` export.
7. **Color Converter** (`/tools/color-converter`) — Real-time conversion across HEX, RGB, and HSL with channel sliders, color picker, and WCAG contrast ratio badges.
8. **Timestamp Converter** (`/tools/timestamp-converter`) — Live Unix epoch clock and conversion between seconds, milliseconds, ISO 8601, UTC, local time, and relative time.
9. **Hash Generator** (`/tools/hash-generator`) — Client-side SHA-256, SHA-384, and SHA-512 digest generation via the Web Crypto API (`crypto.subtle`) with checksum verification.

### Workbench Capabilities

- **Instant Search & Command Palette** (`⌘K` / `Ctrl+K` or `/`)
- **Category Filtering** across Formatting, Encoding, Generators, Testing, and Converters
- **Favorites & Recently Used History** persisted locally in `localStorage`
- **Light, Dark, and System Themes** with zero flash of unstyled content
- **Clipboard Copy & Toast Notifications** across every tool
- **Responsive Navigation** with persistent desktop sidebar and accessible mobile drawer

## Screenshots

> Start the local server (`npm run dev`) to explore the Light and Dark themes across desktop and mobile viewports.

| View | Route | Highlights |
| :--- | :--- | :--- |
| Overview Workbench | `/` | Hero, pinned favorites, recent tools, quick-launch grid |
| Tool Directory | `/tools` | Live search, favorites toggle, category tabs |
| JSON Formatter | `/tools/json-formatter` | Syntax validation, indentation, key sorting |
| Regex Tester | `/tools/regex-tester` | Live match highlights and capture groups |

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 & shadcn/ui-style primitives
- **Icons:** Lucide React
- **Markdown:** `react-markdown` + `remark-gfm`
- **Testing:** Vitest & Testing Library

## Installation

### Prerequisites

- Node.js 20+ (tested on Node 24)
- npm 10+

### Local Setup

```bash
git clone https://github.com/vanshvats07/devdock.git
cd devdock
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Create production build
npm run start      # Serve production build
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript compiler checks
npm test           # Run Vitest unit tests
```

## Project Structure

```text
devdock/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/ci.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── contribute/
│   │   ├── tools/
│   │   │   ├── base64/
│   │   │   ├── color-converter/
│   │   │   ├── hash-generator/
│   │   │   ├── json-formatter/
│   │   │   ├── markdown-preview/
│   │   │   ├── regex-tester/
│   │   │   ├── timestamp-converter/
│   │   │   ├── url-encoder/
│   │   │   ├── uuid-generator/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── providers/
│   │   ├── shared/
│   │   ├── tools/
│   │   └── ui/
│   ├── hooks/
│   └── lib/
│       ├── tools/          # Pure tool logic, registry, and unit tests
│       └── utils.ts
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── CHANGELOG.md
└── LICENSE
```

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and our [Code of Conduct](./CODE_OF_CONDUCT.md) before opening a pull request.

## License

Licensed under the [MIT License](./LICENSE).

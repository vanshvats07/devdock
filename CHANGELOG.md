# Changelog

All notable changes to **DevDock** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-07

### Added

- Central typed tool registry (`src/lib/tools/registry.ts`) with category and search helpers.
- Responsive application shell with desktop sidebar, mobile drawer, top bar, and `⌘K` / `/` command palette.
- Light, dark, and system theme support with FOUC prevention.
- Toast notifications and clipboard copy utilities.
- Favorites and recently used tool history persisted in `localStorage`.
- Nine client-side developer tools with unit tests:
  - JSON Formatter (`/tools/json-formatter`)
  - Base64 Encoder / Decoder (`/tools/base64`)
  - URL Encoder / Decoder (`/tools/url-encoder`)
  - UUID Generator (`/tools/uuid-generator`)
  - Regex Tester (`/tools/regex-tester`)
  - Markdown Editor (`/tools/markdown-preview`)
  - Color Converter (`/tools/color-converter`)
  - Timestamp Converter (`/tools/timestamp-converter`)
  - Hash Generator (`/tools/hash-generator`)
- Overview (`/`), Tool Directory (`/tools`), About (`/about`), and Contribute (`/contribute`) pages.
- Open-source documentation, GitHub issue/PR templates, and CI workflow.

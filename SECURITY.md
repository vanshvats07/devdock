# Security Policy

## Privacy & Security Model

DevDock is designed as a **100% client-side** developer productivity application:

- All transformations (JSON formatting, Base64/URL encoding, regex evaluation, Markdown preview, UUID generation, color/timestamp conversion, and Web Crypto SHA hashing) run exclusively in browser memory.
- User payloads are **never** transmitted to any backend server, telemetry service, or third-party API.
- Only theme preference (`devdock-theme`) and tool favorites/history (`devdock-tool-preferences`) are stored locally in `localStorage`.

## Supported Versions

Security updates are applied to the latest `main` branch release.

| Version | Supported |
| :--- | :--- |
| `main` (latest) | Yes |

## Reporting a Vulnerability

If you discover a security issue (such as XSS in Markdown rendering, unsafe regex handling, or dependency vulnerabilities), please **do not** disclose it publicly in a regular issue until maintainers have reviewed it.

Instead:

1. Open a private GitHub Security Advisory on `vanshvats07/devdock`, or
2. Contact the maintainer directly with reproduction steps, affected files, and impact details.

We aim to acknowledge reports within 48 hours and ship fixes promptly.

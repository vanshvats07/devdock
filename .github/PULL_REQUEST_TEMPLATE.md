## Summary

Describe the change, why it is needed, and link any related issue (e.g. `Closes #12`).

## Type of Change

- [ ] New developer tool
- [ ] Enhancement to existing tool or workbench UX
- [ ] Bug fix
- [ ] Documentation / templates / CI

## Checklist

- [ ] Code follows DevDock's modular architecture (pure utility + UI component + registry entry if applicable)
- [ ] Strict TypeScript passes (`npm run typecheck`) with no unnecessary `any`
- [ ] ESLint passes (`npm run lint`)
- [ ] Vitest unit tests pass (`npm test`) and new logic includes tests
- [ ] Production build passes (`npm run build`)
- [ ] Verified light & dark themes and responsive layout
- [ ] No user data is sent to external servers

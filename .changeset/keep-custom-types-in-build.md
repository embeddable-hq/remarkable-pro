---
'@embeddable.com/remarkable-pro': patch
---

Fix the empty `dist/embeddable-types-*.js` (empty since 0.12.2): declare the custom type files and the built types file as side effects, so the library's custom types and their options are in the types file again. Workspaces get them after updating remarkable-pro and pushing again.

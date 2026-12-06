# Dashboard interactions and navigation

Approved scope: user's “ok fix đi” following the latest audit. Implement inline with regression tests and browser checks; do not push until requested.

## Design
- Block add/buy before any cart mutation or success toast for guests. Open Login, retain the course page so the user can retry after authentication.
- One shared header for both themes: Trang chủ, Khám phá -> Catalog, and member-only Khóa học của tôi -> Dashboard. Keep Explore and remove the redundant Profile menu item.
- Preserve Dashboard's green visual identity and sections while replacing static controls with semantic buttons, forms, tabs, and dialogs.
- Use explicit course/lesson/timestamp hash parameters. Keep the existing React lesson and add contextual AI/cloud learning views, rather than routing every course to React.
- Share locally persisted notes, notifications, visit history and lesson progress through App context. Course-specific lesson notes use the same store as Dashboard.
- Notes support filter/search, create/edit/delete confirmation, Markdown download, and a safe print view for browser PDF saving. Notification count derives from actual records, with read/delete/show-all interactions.
- Both themes share every new functional component. The project remains a frontend prototype.

## Steps
- [x] Write and run failing tests: guest cart mutation; query route protection; valid/invalid lesson context and timestamps; note filtering/CRUD; visit history; safe print export.
- [x] Implement model, shared header, cart guard, Profile cleanup and routing/context stores.
- [x] Implement Dashboard course links, grade tabs/details/curriculum, history, notes and notifications.
- [x] Wire lesson context, shared notes/progress and create-note focus.
- [x] Run complete tests/build; test light/dark workflows, reload, export and guest/member behavior in the browser; independent review and final verification.

## Verification
- 30 unit tests pass; production Vite build and git diff --check pass.
- Browser exercised guest/member cart, shared navigation/Profile, grade tabs/details/curriculum, note CRUD/search/lesson timestamps, notifications, Markdown download, playback replay, reload and multi-tab/account isolation in both themes.
- Print HTML escaping is covered by tests; browser automation security policy blocked opening the Blob print tab, so actual browser print/PDF saving was not verified.
- Review evidence and screenshots: `../../../../review-weedu/new-requirements/`.

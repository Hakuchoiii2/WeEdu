# WeEdu prototype fixes

> Execution: inline, following the user's approval of the preceding review and request to check light/dark parity.

**Goal:** Fix the reviewed prototype defects in both themes, retaining the existing visual identity.
**Architecture:** Shared route/validation helpers and React state for favorites/errors. Functional screens share one component across themes; scoped CSS supplies the dark palette. Shared UTC+7 calendar and deadlines use existing dated records, never invented future dates.
**Tech stack:** React 19, Vite, Node's built-in test runner; no additional packages.
**Spec:** The eight-point review in this chat, approved by “ok fix thử”; follow-up requests light/dark prototype parity.

## Constraints and review focus
- Local prototype only; no real authentication/payment service is introduced.
- Direct URLs, browser back, and logout must not expose member screens to guests; preserve the destination after login.
- Favorites must distinguish courses, survive reload/theme changes, and remain blocked for guests.
- Card validation must reject malformed/expired values; alternative methods must not require card details. Input edits clear their own error.
- Wrong/right quiz feedback must survive rerenders and theme changes.
- UTC+7 day/month rollover, leap years, empty upcoming deadlines, and history navigation must stay consistent in both themes.

## Tasks
- [x] Add failing behavioral tests for protected routes, favorites, payment validation, quiz grading, and UTC+7 calendar/deadline boundaries.
- [x] Implement helpers and wire route guards, login continuation, favorites, and form error state; verify unit tests.
- [x] Add accessible empty cart and disabled checkout; consolidate functional screens and implement shared quiz feedback.
- [x] Share live calendar/date/deadlines across themes; mark only dates from existing records.
- [x] Run full test suite/build, compare live workflows in both themes, inspect screenshots and review the final diff.

## Progress
- Initial review reproduced defects in-browser; repository clean before work.
- Decision: edit the requested project on a dedicated codex branch so the running local app reflects changes immediately; no separate worktree or commits needed for this trial fix.
- 2026-12-06: 16/16 unit tests passed; production build passed; git diff --check passed.
- 26 browser scenarios recorded in ../review-weedu/after/ui-checks.json. A fresh browser page produced no console errors across five shared screens and theme switches.
- Independent read-only review identified six issues. One correction pass fixed stale guard state on Back/logout, malformed email domains, stale landing dates, unknown deadline precision, legacy AddedDark/empty Checkout controls, and preservation of untouched form errors.
- Schedule records retain original November dates. Unknown exam time/unit are omitted. No fictitious future schedule was added.

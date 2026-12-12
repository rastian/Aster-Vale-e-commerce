# SCA-5 · Onboarding flow v2 — acceptance report

**Ticket:** https://linear.app/scaff/issue/SCA-5/onboarding-flow-v2
**Status:** Not completable in this workspace. No code changed.
**Checked:** 2026-12-12, branch `scaff/complete-sca-5-identify-the-acceptance-c` (from `main` @ `f4ad700`)

## Ticket text

> Onboarding flow v2
> Mock ticket for testing.
> Rework the first-run experience based on usability round 1. New users should know what to do after they open Scaff.

## Derived acceptance criteria

The ticket has no explicit criteria. These are the testable outcomes implied by its three sentences.

| # | Criterion | Derived from | Result |
|---|-----------|--------------|--------|
| AC1 | A first-run experience exists and is shown only on a user's first launch of Scaff | "Rework the first-run experience" | **Unverifiable** — Scaff's source is not in this repo |
| AC2 | The rework addresses specific findings from usability round 1 | "based on usability round 1" | **Unverifiable** — no findings available (see Gap 2) |
| AC3 | After opening Scaff, a new user can identify their next action without help | "New users should know what to do after they open Scaff" | **Unverifiable** — no artefact to test; no success metric defined |
| AC4 | Returning users are not shown the first-run flow again | Implied by "first-run" | **Unverifiable** |
| AC5 | Flow is dismissible and keyboard/screen-reader accessible | Baseline for any modal/onboarding surface; matches the engineering handoff note on the project canvas ("trap focus in drawers, Escape closes, return focus to trigger, respect reduced motion") | **Unverifiable** |

## Gaps

### Gap 1 — Wrong product in this workspace
The ticket targets **Scaff** (the design studio app). This repo is the **Aster & Vale** boutique storefront.

- `main` contains only `.gitignore`.
- Storefront code is on unmerged branches `scaff/build-and-code-a-polished-responsive-e-c` and `scaff/create-a-product-first-homepage-explorat`.
- `git grep` across all branches for `onboard|first-run|first-visit|welcome|tour|getting started|localStorage` returns nothing. There is no existing first-run experience to rework.

**Needed:** link SCA-5 to the Scaff repository, or reword the ticket if a storefront first-visit experience was intended.

### Gap 2 — Usability round 1 findings are not available
The rework is supposed to be driven by research, but this project has no meetings, notes, or research files. The only team notes on the canvas (Priya/PM, Nico/Brand, Aya/Design, Leo/Eng) concern the storefront's Release 01 scope and homepage hero, not onboarding.

**Needed:** the round-1 session notes or synthesis (what new users tried to do, where they stalled, direct quotes). Without them AC2 cannot be designed against, let alone verified.

### Gap 3 — No definition of "know what to do"
AC3 is the ticket's core outcome but has no measurable form. Suggested definition for v2:

- ≥ 4 of 5 unmoderated first-time testers reach a defined first action (e.g. open a project, start a chat, import a file) within 60 s without prompting.
- ≤ 1 of 5 asks "what do I do now?" or equivalent.

**Needed:** agreement on the target first action and the pass threshold.

### Gap 4 — "v2" with no v1 reference
Nothing in the project records what v1 looked like or why it failed. A screenshot or recording of the current Scaff first-run plus the round-1 failure points would make the rework scoped rather than speculative.

## What would make this ticket completable

1. Point SCA-5 at the Scaff codebase (or restate it for Aster & Vale).
2. Attach usability round 1 notes to the project so they can be searched and cited.
3. Add AC3's success metric and the intended first action to the ticket.
4. Attach a v1 screenshot/recording.

With those in place, the criteria above can be turned into a checklist and each one verified against a live preview.

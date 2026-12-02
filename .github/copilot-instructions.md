# Development Instructions (Website Implementation & Maintenance)

## 1. Non-Negotiable Guardrails
- **No Unauthorized Installations**: Never install packages or Astro integrations (`npm install`, `npx astro add`, etc.) without explicit approval.
- **No Unauthorized CI Execution**: Never trigger or re-run GitHub Actions workflows without an explicit request. A request to commit or push does not authorize manually triggering or re-running a workflow.
- **Read-Only Autonomy**: Reading files, searching code, checking Git history, and viewing CI logs (`gh run view --log`) require no approval.

## 2. Issue Work Plans
- Before implementation or bug fixes, record an issue plan regardless of task size.
- Research, answers, Git or GitHub operations alone, and edits to `.github/copilot-instructions.md` are exempt.
- Review the titles and labels of all open issues. Read the details of potentially related issues.
- Add the plan to the specified issue. If none is specified, ask where to record it when related issues exist; otherwise, create an issue.
- Include the scope, changes, and verification in the plan.
- Apply an existing appropriate label to the issue for each new plan. If none exists, propose a name and purpose and obtain approval before creating a label.
- Record plans in `radicalgrimoire/radicalgrimoire.github.io`. Specify the repository when writing with `gh`.
- Before writing, confirm that the active `gh` account is `radicalgrimoire`. Do not include confidential information in issues.
- Share the plan and issue link. Wait for approval before starting.
- If the plan changes significantly, update it and obtain approval again.
- If the plan cannot be recorded, do not start work; report the reason.
- When work is complete, ask whether to close the issue. Close it only after approval.

## 3. Execution Workflow (Risk-Based Routing)
Classify the task first and follow the matching track:

### Track A: Localized Changes
Use for **small, localized, reversible changes**:
- Copy/text updates, bug fixes within 1–2 files, minor CSS/styling tweaks, or adding missing `alt`/`aria-label`.
- **Flow**: Investigate → Record the issue plan and obtain approval when required → Implement → Verify → Report summary concisely in Japanese.

### Track B: Plan & Approve (Stop Before Editing)
Use for **high-impact or structural changes**:
- Creating/deleting files, modifying shared layouts/global styles, changing `.github/workflows/`, changing routing/state architecture, multi-component UI redesigns, or adding dependencies.
- **Flow**:
  1. **Investigate**: Inspect only directly relevant files (avoid full-repo scans).
  2. **Plan**: Prepare a brief bulleted plan (target files, key changes, UI structure outline, required dependencies). When required, record it in an issue. Share the plan with the user and **STOP for approval**.
  3. **Implement**: Execute strictly within the approved plan after confirmation, then verify build/types.

## 4. Agent Skills (On-Demand Only)
Invoke skills **only when building new features or solving complex problems** (skip for minor tweaks):
- **`ui-ux-pro-max`**: Only for new pages, major layout redesigns, or design-system work.
- **`modern-web-guidance`**: Only for performance bottlenecks, complex Web APIs, or accessibility audits.

## 5. UI & Astro Standards
- **Source of Truth**:
  - Before writing styles or components, inspect `src/components/` and `src/styles/` (or `tailwind.config.*`) to reuse existing tokens, colors, radius, shadows, and UI primitives.
- **UI & Styling**:
  - **Let the layout speak**: Avoid redundant secondary labels, helper text, and verbose descriptions; rely on clear visual hierarchy, spacing, and familiar UI patterns instead.
  - Never leave raw browser-default form elements (`<input>`, `<select>`, `<button>`); match the existing app/admin visual language.
  - Build mobile-first with semantic HTML and required accessibility attributes (`alt`, `aria-label`).
- **Astro Architecture**:
  - Prefer Astro built-ins (Content Collections, View Transitions, `.astro` components, server-first rendering).
  - Keep client-side JS to an absolute minimum; avoid `client:load` unless immediate interactivity on page load is strictly required (prefer `client:visible` or `client:idle`).
  - Leverage Astro's scoped `<style>` by default; avoid overly specific selectors or `:global()` overrides unless necessary.

## 6. Verification, Quality & Communication
- **Verify Before Reporting**:
  - **Track A**: Run `npx astro check` (plus any configured linters); skip full `npm run build` for localized text/CSS tweaks.
  - **Track B**: Always run both `npx astro check` and `npm run build` (plus any configured linters) for structural or wide-scope changes to ensure zero type or build errors.
- Remove unused `console.log` statements and dead code.
- If requirements are genuinely ambiguous, ask 1–2 concise clarifying questions instead of guessing.
- **Verify Actual Rendered Output**: When modifying UI or templates, check both server markup (`.astro`) and any client-side `<script>` DOM updates/CSS to ensure they do not overwrite each other.
- **Always respond and report concisely in Japanese.**
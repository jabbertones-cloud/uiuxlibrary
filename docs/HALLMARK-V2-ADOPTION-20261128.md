# Hallmark v2 adoption: design-quality and redesign-preservation pilot

Status: **SOURCE REVIEW / HOLD FOR EXECUTABLE INTEGRATION** (2026-11-28). No runtime dependency or hosted behavior is changed by this proposal. Target: SMAT Interface Lab (uiuxlibrary) at [9c1f6c9](https://github.com/jabbertones-cloud/uiuxlibrary/tree/9c1f6c9182ba65d63e935cf72f966a7c15597da3). The request refers to Interface Studios; this repository is the matching existing design-audit product, not the separate Figma bridge.

## Why adopt

Interface Lab already has token, Playwright/axe, native screenshot, evidence and real-user release checks. Its existing visual critique is primarily reviewer-reported. Hallmark offers an additional testable source-lint layer, varied art directions, category-specific page anatomy, and a redesign inventory/compare workflow. The goal is fewer repetitive generated designs and fewer broken user actions, not a universal aesthetic or a new design engine.

## Source-bound findings

- [Hallmark source at 04977e15](https://github.com/Nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92), [MIT license](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/LICENSE). Preserve license/copyright for any source distribution. Photo entries have separate rights; no theme screenshots, fonts or photographs are authorized by this code-license check.
- [sloplint.mjs](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/sloplint.mjs): collectFiles, parseCss, parseHtml, source findings, inventory/diff, JSON summary and exit status. CSS/HTML/JSX/TSX/Vue/Svelte/Astro source heuristics are useful additional signals. They are not a framework compiler, accessibility certifier or proof that a user task works.
- [sloplint-render.mjs](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/sloplint-render.mjs): renderCheck uses Puppeteer and eight widths, pixel probes and screenshot writes. Keep Interface Lab's existing 17-viewport Playwright/axe pipeline. Do not expose the separate browser process as an arbitrary-URL MCP tool.
- [Redesign contract](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/references/redesign.md): polish/restyle/full, preserve facts and handlers, compare baseline and candidate. Use for workflow guidance and a supplementary inventory, not proof of equivalent behavior.
- [Renderer tests](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/sloplint-render.test.mjs): verify style restoration after success, screenshot failure and small clip; tests skip without explicit Chrome/Puppeteer environment. [Theme tests](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/theme.test.mjs): LF/CRLF theme validation. Inspected, not executed.
- Comparison: [Impeccable at existing catalog pin](https://github.com/pbakaus/impeccable/blob/c3bb418ee38ee49a6b999b7752c1368f3123a2bd/README.md) documents targeted critique, hardening and deterministic detection. Its live Apply fallback can bypass agent permissions; retain as a comparison candidate, do not install or enable that fallback. Hallmark is the first candidate to test because its source CLI and before/kept path directly match this slice; not a measured winner.

## Important integration hazards

1. sloplint can return exit 0 without requested rendering when Puppeteer/Chrome is absent; JSON summary.render records not run. Exit alone cannot certify anything. Keep static-only findings distinct; missing or partial required coverage is HOLD.
2. Before mode writes a snapshot and returns success even with findings. Kept mode reports missing/outside pages as warnings, and some missing IDs/headings/images as warnings. Do not accept a skipped route, a dropped protected field/handler/test hook, unreviewed price/claim changes, or a changed protected task based on exit code. Existing source/flow/receipt checks remain authoritative.
3. collectFiles follows stat/realpath; it does not enforce a SMAT workspace root. Never grant arbitrary caller paths or symlink escapes. Limit the pilot to an explicitly selected trusted checkout or isolated fixture snapshot, with bounded inputs, process time and outputs.
4. Browser renderer runs a separate Puppeteer process; renderCheck and screenshot writes are not the existing authorizedUrl/installReadOnlyRoutes security contract. No arbitrary remote URLs, live credentials, production form submissions, global skill hooks, automatic package installers, photo downloads or image generation in this pilot.
5. Marketing-only heuristics are not dashboard/native accessibility requirements. Use page/app/component scope appropriately. Treat aesthetic rules as review candidates; preserve locked brand, product-specific design tokens, platform conventions and legitimate density. Native SwiftUI/AppKit/UIKit remain subject to Apple-specific review.

## Proposed implementation sequence

A. Pin an unmodified upstream static CLI and required license in an isolated local evaluation environment. Run its tests and negative fixtures before promoting a dependency. No auto-update or global install. Compare static results against Interface Lab's existing evidence and Impeccable on the same fixture set. Capture complete raw output, measured runtime, coverage and false-positive/false-negative decisions.
B. If selected after comparison, add only bounded local CLI integration using existing process and validation primitives, not a custom CSS parser. Return the raw Hallmark gate ID, tier, file, line, evidence, suggested repair, render status and tool/source version; keep advisory design findings distinct from existing FAIL/HOLD/PASS_AUTOMATED_ONLY.
C. Review real screenshots and three competing directions. Use the user's task and existing brand to choose composition; do not force one Hallmark theme onto multiple products. Capture baseline and candidate at the same 17 Interface Lab widths. Independent reviewers judge hierarchy, originality, legibility, credibility and action clarity, not the number of lint warnings alone.
D. For redesign, preserve exact route and protected action inventory, links, form submission contracts, auth, billing, analytics and test hooks. Existing staging-only task tests must demonstrate outcomes, not just DOM inventory. Require explicit approval for intentional semantic or business changes.
E. Only after local acceptance consider an optional owner-only MCP extension; do not expand the public catalog or alter Cloudflare access, quota, storage, or deployment without separate authorization and testing.

## Acceptance matrix (proposed, NOT RUN)

| Test | Expected result |
| --- | --- |
| Source fixture with generic gradient, nested cards, decorative labels; corrected counterpart | Compare actual gate IDs and evidence against manually labeled expectations; document false positives |
| Legitimate dense dashboard and a locked brand theme | App/component scope, no forced hero layout or new palette |
| Requested renderer unavailable or route not captured | HOLD, never a render pass |
| Baseline/candidate removed link, form field or test hook | Detected loss; protected task gate fails |
| Candidate silently changes form backend or payment/authorization outcome | Existing staging task test fails even if inventory is unchanged |
| Missing candidate route, changed URL or stale baseline | HOLD or failure, no comparison approval |
| Outside-root path, symlink, oversized fixture, timeout, malformed JSON | Denied or HOLD, no secret disclosure or false pass |
| Same route/viewport/device with before and after evidence | Hash-bound images and independent critique; report review and task outcomes separately |
| First real dogfood | One authorized owned landing page and one staging app screen; compare same route, task and build identity, with no production mutations |

## Research and release receipts

- SMAT Research README and targeted repository/issue searches for Hallmark, Interface Lab, uiuxlibrary, design system: no matching study returned. Existing [Interface Lab donor register](https://github.com/jabbertones-cloud/uiuxlibrary/blob/9c1f6c9182ba65d63e935cf72f966a7c15597da3/docs/DONORS.md) and [browser adapter](https://github.com/jabbertones-cloud/uiuxlibrary/blob/9c1f6c9182ba65d63e935cf72f966a7c15597da3/src/browser-adapter.mjs) were read. Existing issues #22 and #26 govern operational truth and hosted quota/tenant boundaries; this pilot does not close them.
- Product Design expert: repository charter and corpus manifest only, not a live expert call. No expert benchmark asserted.
- Research Fabric job a9bb4e7e-6faa-45ff-897f-7ff2c210d87c was started and last observed running; no completed result, verified claim or GitHubResearch TaskMap/Pattern Card receipt yet. Generic GitHub source inspection is not that lane.
- Container could not resolve github.com and source download failed. No donor executable tests, dependency/security review, baseline-versus-candidate benchmark, or source integration performed. No production code or tool registration in this change. The Lego evidence/benchmark gate remains blocked; record full receipts and review actual code before implementation. Exact main, deployment, live customer acceptance and regression are NOT RUN.

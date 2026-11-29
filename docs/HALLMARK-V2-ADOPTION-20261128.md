# Hallmark v2 adoption: design-quality and redesign-preservation pilot

Status: **SOURCE REVIEW / HOLD FOR EXECUTABLE INTEGRATION** (2026-11-28). No runtime dependency or hosted behavior is changed by this proposal. Target: SMAT Interface Lab (uiuxlibrary) at [9c1f6c9](https://github.com/jabbertones-cloud/uiuxlibrary/tree/9c1f6c9182ba65d63e935cf72f966a7c15597da3). The request refers to Interface Studios; this repository is the matching existing design-audit product, not the separate Figma bridge.

## Why adopt

Interface Lab already has token, Playwright/axe, native screenshot, evidence and real-user release checks. Its existing visual critique is primarily reviewer-reported. Hallmark offers an additional testable source-lint layer, varied art directions, category-specific page anatomy, and a redesign inventory/compare workflow. The goal is fewer repetitive generated designs and fewer broken user actions, not a universal aesthetic or a new design engine.

## Source-bound findings

- [Hallmark source at 04977e15](https://github.com/Nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92), [MIT license](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/LICENSE). Preserve license/copyright for any source distribution. Photo entries have separate rights; no theme screenshots, fonts or photographs are authorized by this code-license check.
- [sloplint.mjs](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/sloplint.mjs): collectFiles, parseCss, parseHtml, source findings, inventory/diff, JSON summary and exit status. CSS/HTML/JSX/TSX/Vue/Svelte/Astro source heuristics are useful additional signals. They are not a framework compiler, accessibility certifier or proof that a user task works.
- [sloplint-render.mjs](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/sloplint-render.mjs): renderCheck uses Puppeteer and eight widths, pixel probes and screenshot writes. Keep Interface Lab's existing 17-viewport Playwright/axe pipeline. Do not expose the separate browser process as an arbitrary-URL MCP tool.
- [Redesign contract](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/references/redesign.md): polish/restyle/full, preserve facts and handlers, compare baseline and candidate. Use for workflow guidance and a supplementary inventory, not proof of equivalent behavior.
- [Renderer tests](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/sloplint-render.test.mjs): verify style restoration after success, screenshot failure and small clip; tests skip without explicit Chrome/Puppeteer environment. [Theme tests](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/theme.test.mjs): LF/CRLF theme validation. Inspected; the renderer suite was invoked on M1, but all seven tests skipped because Puppeteer was not available. See observed pilot below.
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
- Research Fabric job a9bb4e7e-6faa-45ff-897f-7ff2c210d87c was started and last observed running; no completed result or verified claim yet. GitHubResearch CLI v0.11.1 was also executed on M1 at 382adba9595447180834781ec8837de42688fbe6: cards search query 'Hallmark sloplint source design audit anti-patterns' yielded eight score-zero cards; library search 'Hallmark sloplint redesign preservation' returned unrelated hits; TaskMap query 'Hallmark sloplint static design pattern lint and before kept preservation for Interface Lab with allowlisted Playwright' with --repo uiuxlibrary returned unrelated keychain, shipping and photo intake patterns and empty evidenceFiles. Rejected this TaskMap as irrelevant; no credible integration map yet.
- Container could not resolve github.com, but M1 could fetch the exact donor files. Static syntax and synthetic CLI probes executed (below); no real-page/browser comparison, full donor test suite, dependency/security review, independent competing-donor benchmark or source integration performed. No production code or tool registration in this change. The Lego evidence/benchmark gate remains blocked. Exact main, deployment, live customer acceptance and regression are NOT RUN.

## Observed M1 pilot (synthetic, static only)

Node v22.23.3 on M1; downloaded exact pin to isolated scratch directory. Git blob hashes of sloplint and LICENSE matched GitHub connector (a7a2cc80c5cc9404e929e53a7b5bd1d91effb092 and f4bfc53d8d773d3b10d95c2d58a5773dd4e2f3aa). Node syntax check succeeded. Upstream renderer tests: 7 skipped, 0 passed, 0 failed. Chrome installed; Puppeteer unavailable. No global installation attempted.

Fixture: one HTML receipt archive app screen with a nested card, gradient literal colors, transition:all, receipt link, search form with named q field, and search-submit test hook. Candidate removes gradient and nesting, uses a tokenized background, changes transition to opacity and removes decorative text. A separate adversarial candidate deletes the receipt link, renames q and removes the test hook. The donor CLI itself (not a reimplementation) produced:

| Invocation | Exit | FAIL | REFLEX | WARN | Coverage |
| --- | ---: | ---: | ---: | ---: | --- |
| initial --scope app --json | 1 | 6 | 3 | 1 | static |
| initial --render | 1 | 6 | 3 | 1 | render not run, no Puppeteer |
| initial --before | 0 | 5 | 3 | 1 | static inventory |
| corrected candidate | 1 | 1 | 4 | 1 | static |
| damaged candidate --kept | 1 | 4 | 4 | 1 | static compare |

Initial gate IDs 2a (gradient), 4 (nested card), 10a (transition all), 20 (missing Hallmark stamp) and 48 twice (color literals). The candidate eliminated 2a, 4, 10a and both 48 findings; stamp remained. Reflex count rose from 3 to 4 (additional pure white background finding); this is evidence that fixing counts alone is not aesthetic approval. The before command returned exit 0 with five reported failures. Kept produced three separate FAIL findings for the deleted link, renamed field and missing test hook, with inventory links 1/2, fields 0/1, test hooks 0/1. This is useful coverage of three intentionally planted regressions, not proof of arbitrary redesign preservation or improved conversion.

Next: compare held-out fixtures and actual owned staging pages against existing Interface Lab checks and pinned Impeccable, then run browser tests with an isolated compatible dependency and existing network policy. Do not promote this partial synthetic comparison to a measured product-quality claim.

## M1 executable donor checks (observed)

RemoteDesk M1, Node 22.23.3, sparse checkout of exact donor SHA 04977e15f3dfd6ee4b74c887dac3eb52665d6c92 under isolated scratch directory. No global installs.
- Theme and reroll regression tests: 6 passed, 0 failed, 0 skipped. Separate run of theme plus browser probe regressions: 2 passed (same theme tests), 7 skipped (Puppeteer test environment absent), 0 failed. Counts overlap; do not add them.
- Synthetic app HTML fixture: gate 2a FAIL for purple-to-blue gradient; gate 10a FAIL for transition: all. Before command recorded 2 links and 1 field (the form action is included among links), with 6 FAIL and 2 REFLEX; after removing /pricing link and email input, kept returned exit 1, 9 FAIL, 2 REFLEX, with explicit missing-link and missing-field evidence (links 1/2, fields 0/1).
- Requested render reported `not run: no puppeteer-core found locally, globally or via HALLMARK_PUPPETEER`. No browser rendering or live interface proof.
- GitHubResearch CLI on M1, repository HEAD 382adba9595447180834781ec8837de42688fbe6: `cards search --query 'design anti-pattern source lint redesign preservation links form controls' --domain design`; `library search --query 'hallmark sloplint redesign'`; `taskmap --problem 'Add Hallmark sloplint static design heuristic review and preserve protected route and form inventory in Interface Lab. Existing Playwright axe remains authoritative.' --repo uiuxlibrary`. Actual TaskMap returned unrelated resale, Amazon, macOS CI and Blender patterns; evidenceFiles empty. Library matched unrelated SMAT opportunity-engine files. Reject these matches; no credible target-specific TaskMap. This is an actual CLI execution receipt, not a verified design Pattern Card.
- Result: donor static functionality demonstrated on synthetic fixture only. No target benchmark, visual winner, or deploy approval. Research-only guidance is safe to propose; executable integration remains HOLD until a relevant TaskMap, Fabric result, independent source/rights/security review and target comparison.

## Follow-up: executable comparison on M1 (2026-11-28 local)

The research-only pilot now lives under experiments/hallmark/. Pinned Hallmark and Impeccable engines were exercised on three deliberately authored fixtures with the existing Interface Lab adapters. Hallmark static failures fell 16 to 2 and rendered failures fell 17 to 3 on the revised landing fixture. Impeccable findings fell 3 to 1; its remaining cream-palette warning demonstrates independent detector value. The dense dashboard was tested in app scope. All three fixtures passed the existing 17-viewport checks, so aesthetic findings must not be conflated with accessibility failures. Both receipt-search variants passed the scripted task; the unchanged form with intentionally broken backend failed the result assertion. Existing read-only AiSCent homepage audit passed 17 viewports; this is not a Hallmark audit or approval of its visual quality.

The comparison receipt records raw-report SHA-256 values and verified screenshot digests. It contains synthetic test observations, not a customer-outcome study. Raw images remain in isolated scratch. The tests are explicit opt-in and do not change the MCP surface, dependencies, existing release authority or production. The first Fabric job a9bb4e7e-6faa-45ff-897f-7ff2c210d87c completed; a targeted follow-up 0f49ae96-ce2b-476b-82b2-9e6d45e3ebae was queued for source-specific integration evidence. The production adapter remains blocked pending relevant TaskMap/evidence and adversarial path/size/timeout isolation review. No automatic design rejection from donor-specific house-style findings.

## Contained operator prototype and real-source dogfood (2026-11-29 UTC)

Fabric follow-up 0f49ae96-ce2b-476b-82b2-9e6d45e3ebae completed. Its GitHub search was rate-limited, returned no new target donor candidates, and its pinned sloplint document timed out; redesign.md resolved as reported evidence. This is still a production research gap. The actual GitHubResearch local API admitted the Hallmark source location/license from the pinned checkout and generated a TaskMap using explicitly caller-supplied source snippets and a draft Pattern Card. The new receipts under .lego/research/hallmark-pilot-* are not a published canonical card, an independently retrieved card, or sufficient for production release. The older root Lego manifest is for a different feature; it has not been represented as validating this pilot.

Unrestricted Hallmark followed a stylesheet outside its working directory. Node permission mode restricted to an isolated snapshot denied that exact fixture. Node v22 docs explicitly say permissions protect trusted code from accidental access, not malicious code, and follow symlinks: https://nodejs.org/download/release/latest-v22.x/docs/api/permissions.html. The local prototype copies only bounded explicitly selected regular files and pins donor bytes, not arbitrary source code or a directory tree. It reports input hashes and partial static findings. Ten adversarial/functional test groups passed; arbitrary hosted/tenant access, full dependency completeness and hostile-code isolation remain out of scope.

CashCrop actual source at infinitedata ca2071762b04ade0e412f273840067e0cf632936: static marketing HTML 15 FAIL / 8 REFLEX / 3 WARN; style-only candidate 3 FAIL / 9 REFLEX / 2 WARN, with all non-style source unchanged. The residual FAILs include punctuation, Hallmark stamp and overflow guard house rules; the increase in REFLEX findings is retained. React landing TSX alone had 8 FAIL / 2 REFLEX / 1 WARN. Impeccable reported no findings for those two original source files, not proof of completeness. Existing browser audit passed all 34 viewports on local before/after HTML. The first Pricing assertion was ambiguous; the corrected unique price assertion and actual #pricing fragment passed both. See experiments/hallmark/cashcrop-dogfood-receipt.json. No CashCrop repository changes, live deployment, visual approval or customer-outcome claims.

# Hallmark + Impeccable controlled comparison (research only)

These are deliberately authored, synthetic fixtures, not customer sites, source-port code, or a new production interface. The experiment is not automatically run by the MCP or release gate and has no authority to approve a design. Existing Playwright/axe and staging tasks remain authoritative.

## Inputs and reproducibility

- Interface Lab baseline: main 9c1f6c9182ba65d63e935cf72f966a7c15597da3 (existing adapters).
- Hallmark MIT source: https://github.com/Nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92. Review the pinned LICENSE and source; checkout exact commit in a separate directory. The static pilot verifies both the commit and the actual lint script Git blob before executing it.
- Impeccable Apache-2.0 comparator: https://github.com/pbakaus/impeccable/tree/c3bb418ee38ee49a6b999b7752c1368f3123a2bd. The M1 pilot used npm impeccable@4.8.0 and @impeccable/cli-darwin-arm64@0.1.18, with the binary SHA-256 verified against the pinned engine-checksums.txt (543ee2f72036ad185dc9991ac3ba86b74d91f988f3d497776a088b8b65c8a9e1). The registry did not expose gitHead; binary identity is bound by that checksum. Never invoke install/live Apply or bypass permissions. No dependency is added to the root package.
- Node 22.23.3, Chrome 158.0.8127.88, isolated puppeteer-core@25.19.0, existing Playwright 1.65.1 Chromium 159.0.8154.6. Install dependencies only into an explicitly approved scratch workspace; no global install.

From repository root, with trusted local donor checkout and verified macOS arm64 binary paths:

    HALLMARK_CHECKOUT=/absolute/trusted/hallmark IMPECCABLE_BIN=/absolute/verified/impeccable node --test experiments/hallmark/static-pilot.mjs

With existing project dependencies and Chromium installed in an isolated browser cache (or an existing operator-managed cache):

    PLAYWRIGHT_BROWSERS_PATH=/absolute/operator-cache node --test experiments/hallmark/browser-pilot.mjs

The second command launches only loopback fixture URLs, verifies 51 screenshot hashes and three flow screenshot hashes, and confirms an unchanged form's broken backend is caught by the existing staging-task adapter. It cannot certify human usability.

For upstream renderer tests, set HALLMARK_TEST_PUPPETEER to the isolated package's resolved entry point and HALLMARK_TEST_CHROME to the approved Chrome executable; invoke the upstream tests by explicit filename. For sloplint --render use HALLMARK_PUPPETEER pointing at that isolated package root and CHROME_PATH; run on disposable copies of the three fixtures only (renderer writes .hallmark/screenshots). Never run the donor browser against arbitrary user-supplied URLs or authenticated pages.

## Interpretation

Raw Hallmark grades are donor vocabulary, not SMAT release outcomes. Tool-specific stamp, pure-color and generic style rules may be irrelevant to a real locked brand. A syntactic overflow guard is not proof of actual overflow. Impeccable flags the repaired fixture's cream palette even though Hallmark's initial planted findings were removed; a second detector supplies context, not automatic taste approval. A clean accessibility scan does not demonstrate design originality, customer comprehension, or successful action outcomes.

See ../../docs/HALLMARK-V2-ADOPTION-20261128.md and the comparison receipt for findings, limitations and remaining research gates. This is an executable research pilot only; it does not register a new tool or change production behavior.

## Selected-file local scanner (operator-only prototype)

From the audited project's root, with the trusted Hallmark checkout at the documented pin:

    HALLMARK_CHECKOUT=/absolute/trusted/hallmark node /absolute/interface-lab/experiments/hallmark/scan-local.mjs page path/to/landing.html path/to/style.css

Use page, app, or component scope. Select 1 to 32 relative UI source files; no directories, absolute paths, hidden path segments or symlinks. Maximum 512 KiB per file, 2 MiB aggregate. The prototype copies only the selected bytes to a private temporary tree, pins the actual Hallmark script and photo-catalog digests, clears the child environment, sets Node's permission mode to read only that tree, and applies a 15-second process timeout and 1 MiB output cap. It does not execute the input page or invoke Hallmark's renderer. The report binds selected input bytes to SHA-256 hashes and returns REVIEW_REQUIRED or HOLD, never release approval. Unselected local dependencies may be missing from the audit; this is not a complete source graph or runtime proof.

Node's permission model is a trusted-code guardrail, not a sandbox for malicious code. Do not expose this experiment through a hosted MCP, untrusted tenant or arbitrary directory service. No global install, network retrieval, remote scan, or authenticated browser use. A successful result must still be followed by existing Playwright/axe, screenshot review and protected task checks.

    HALLMARK_CHECKOUT=/absolute/trusted/hallmark node --test experiments/hallmark/contained-pilot.mjs

The dedicated containment regression tests require the actual pinned donor. The CashCrop comparison is documented in cashcrop-dogfood-receipt.json; product source and candidate are not included in this repository or deployed.

## Learn from real redesigns: first-viewport action witness

CashCrop PR #287 is a real product-source dogfood: baseline -> candidate v1 -> corrected v2. Both candidates had three raw Hallmark FAIL findings, but v1's intended primary action was below the fold on a 320x568 phone. The final revision restored its geometric first-viewport presence across all 17 sampled sizes. The original navigation action was already in the first viewport; the final primary target is larger (52 vs 28 CSS px). Existing section text, structured data, original link destinations, and keyboard Enter to the onboarding anchor were verified.

Use action-witness.mjs with an existing Playwright page before any interaction that scrolls it, specifying the exact accessible role/name for the intended primary action. IN_FIRST_VIEWPORT means geometric containment of a visible locator, not unobstructed hit testing or human notice. Missing or ambiguous controls return HOLD. Always check the actual destination separately. Do not replace the existing release gate or expose this experimental helper as a hosted service.

    node --test experiments/hallmark/action-witness-pilot.mjs

See cashcrop-first-value-receipt.json for exact source identities and measured results.

## Portfolio loop, November 29 (live read-only and local redesign)

Run the existing fleet command with the approved origin list. The observed run sampled 85 viewport cells across AiSCent, CashCrop, ClaimFix home/pricing and EzSeller. ClaimFix's previous overflow no longer reproduced. EzSeller remains HOLD because its acquisition analytics POST is intentionally aborted. Source review identified the endpoint; no request exception has been added.

Run the opt-in product-specific experiment with the installed pinned Playwright browser:

    node experiments/hallmark/ezseller-first-action-pilot.mjs

It visits only the existing public EzSeller homepage in fresh contexts with the existing read-only network policy. It compares the unmodified page against a local DOM-only hero redesign, with exact form, original link multiset, pricing, trial disclaimer and proof-text checks. No actual click or submit. The new action-trial helper uses Playwright's native click trial only after geometric first-viewport containment and rejects changed scroll/geometry. It cannot establish a successful sign-in or customer conversion. Output and screenshots stay in a temporary directory. Baseline and candidate were checked with Axe at the same 17 sizes; the candidate button was on screen and actionable at all 17 vs six on screen in the baseline. Both had zero sampled Axe violations; the candidate had zero horizontal overflow. The source-grounded candidate retains existing functionality but is not yet a source build or deployed change.

    node --test experiments/hallmark/action-trial-pilot.mjs

See portfolio-loop-20261129.json for source references, measured evidence and native capture HOLD. Native capture on the installed AiSCent Mac build showed a real onboarding dialog, but AX exposed only menu items and the Get Started intent could not be grounded. Do not use a window screenshot alone as evidence of native action success. Obtain fresh, correct-build, window-scoped AX proof before editing or grading the app.

## Second portfolio feedback cycle: ClaimFix, EzSeller and native readiness

The ClaimFix source candidate in PR #42 was tested on M1. A direct link to the existing free-key form raised first-viewport action visibility from 1/17 to 17/17. Both versions reached the existing form using keyboard navigation and passed 17/17 existing responsive/Axe checks. The candidate's exact committed HTML matches the tested SHA-256; no signup, payment or PHI submission. Treat this as source-bound design evidence, not production deployment or conversion lift.

A separate exact-origin/path/method acquisition-event classification experiment on EzSeller reduced unexplained blocked requests from one to zero on three sampled widths while preserving zero completed writes. Unknown writes still fail closed. Do not generalize this suppression to other hosts or POST routes. No production audit policy change has been committed: the source-specific GitHubResearch/Fabric gate remains incomplete.

For native work, record the installed binary/build, actual window screenshot and native post-action witness separately. An installed AiSCent build from November 4 displayed the onboarding sheet, but both generic AX and the existing AiSCent witness failed to ground its controls; a coordinate action did not advance the observed screen. Do not attribute this failure to the later source navigation fix. The iOS device tool interpreter was repaired and USB discovery is healthy but no device is attached; the simulator runtime is unavailable. Do not start Xcode builds below the host disk safety floor. See portfolio-feedback-claimfix-native-20261129.json.

## AiSCent feedback: destination meaning, not just a working link

The 2026-11-29 read-only comparison moved the existing free-questionnaire sentence ahead of the primary action and retained all other sentences, links and proof. First-viewport hero action presence improved from 12/17 to 17/17, with native Playwright trial actionability at all 17, no sampled Axe violations or horizontal overflow. The separate header action already worked. This was local DOM-only experimentation, not a product source build or deployment.

The live English questionnaire reproduced existing aiscent-help-site issue #75: submitted with no Apple reply, submitted with a reply, and explicit rejection all exposed the rejection-specific detail guide. A bounded local DOM trial removed that link only for the two submitted cases and verified unchanged heading, advice, disclaimer, optional email form, and all other destinations. Explicit rejection retained its guide. All non-read requests remained blocked. Run the research-only replay from this repository with the existing browser installed:

    node experiments/hallmark/aiscent-result-pilot.mjs

See aiscent-feedback-20261129.json for measured evidence, research limits and the precise source correction proposal. Do not certify production routing, localized behavior, saved-result email links or customer outcomes from this DOM trial. Source implementation and release remain HOLD until target-specific evidence, actual product build and locale/analytics/email regression checks are available.

## Actual product runtime follow-up

PR aiscent-help-site #84 is now an actual source-built candidate, not the earlier DOM experiment. The scoped English hero passed 17/17 viewport trials; 16 submitted/rejected questionnaire cases across en/fr/ja/ar passed against the built source and existing saved-result payload policy, with all POST requests intercepted. ClaimFix PR #42 passed the exact-head local workerd storefront smoke using its own lockfile. See product-runtime-feedback-20261129.json for the source identities, exact results, and release limitations.

Use the original AiSCent pilot with `--require-correct-routing` to require the observed live result counts to match the customer scenario. It exits nonzero if the unmodified live site fails, even when the local DOM trial succeeds. This is a read-only release witness, not a deployment or proof of email delivery. Do not confuse a source-built candidate or local workerd run with production.

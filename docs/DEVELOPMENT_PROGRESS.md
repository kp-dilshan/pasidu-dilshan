# Development progress

## Phase 00

Completed the read-only audit, desktop and mobile inspection, content inventory and migration recommendation.

## Phase 01

Moved the root application to Next.js App Router with strict TypeScript and Tailwind. Preserved public portrait and icon URLs, section anchors and the six Behance gallery URLs. Replaced the continuous canvas with a static background and preserved the lightweight role rotation. Added a browser email draft and retained the existing contact information. The original branch history and working tree baseline remain recorded in [the migration inventory](MIGRATION_BASELINE.md).

The Crimson Circuit redesign, verified CV and project assets, actual contact API, dashboard and production release are scheduled separately.

The development server served the portfolio on loopback. Browser checks at 1280 × 800 and 390 × 844 covered the five section IDs, six project cards, portrait, desktop project navigation, mobile menu and Escape handling, and labeled contact form. Neither viewport had page-level horizontal overflow. The production build generated the homepage as static HTML, and TypeScript, ESLint and three Node tests passed.

## Phase 02

Applied the Crimson Circuit palette and warm light theme to the existing portfolio. Added persistent theme switching, a PDK monogram, the floating header, reusable bento and button styles, accessible form treatments, and local fonts including Sinhala glyph support. Kept the five anchors, existing education and skills, project images and Behance URLs, contact draft, and original portrait.

Checked both themes at 360 × 800, 390 × 844, 768 × 1024, 1024 × 768, 1366 × 768, 1440 × 900, and 1920 × 1080. Page-level horizontal overflow was zero in all 14 combinations. Verified theme persistence, keyboard activation, Escape and focus return, anchor focus, labeled input focus and project image loading. Recorded contrast ratios in the [design system](DESIGN_SYSTEM.md). Phase 03 covers the final cinematic hero.

## Phase 03

Built an engineering-focused hero with a transparent portrait, a session-based PDK entrance, kinetic typography, rotating interests, magnetic CTA highlights and an original ESP32-inspired engineering scene. The board supports pointer response and an exploded view. Mobile and low-capability layouts use the static board illustration. Existing links, typography, themes and other portfolio sections were preserved.

ESLint, TypeScript, all three tests and the production build passed. The homepage is statically prerendered. Both themes were checked at the seven requested sizes, with zero page-level horizontal overflow and no CTA or scene-control overlap across the 14 combinations. At 1366 × 768 the CTA top stayed at 581 px and hero height at 771 px across an observed interest transition. Desktop WebGL, the mobile fallback, theme switching, keyboard focus, motion pause/resume, the intro's session behavior and both CTA anchor destinations were exercised in the local browser.

The portrait derivative is 118,134 bytes before responsive image delivery. No FPS benchmark or Lighthouse audit was run. Reduced-motion emulation and forced WebGL context loss were not verified in the browser. The renderer emitted an upstream Three.js Clock deprecation warning and the build retained the existing Browserslist data warning.

## Phase 04

Connected native scroll progress to the header, cinematic hero and existing 3D board. Added a controlled board separation with manual override, a static WebGL recovery path, staggered section reveals, a skills stack, a progressive education timeline and the six-project sticky showcase. Contact still prepares a draft in the visitor's email app. The portfolio remains statically prerendered.

Checked dark and light at 360 × 800, 390 × 844, 768 × 1024, 1024 × 768, 1366 × 768, 1440 × 900, and 1920 × 1080. No page-level horizontal overflow was observed. The four tested desktop sizes used the horizontal track. The three smaller sizes kept the normal project layout. Verified all six project link targets, keyboard focus, mobile menu Escape handling, contact navigation and browser Back/Forward. Explicit browser emulation confirmed reduced motion removed the sticky stage and WebGL canvas and kept all six projects visible. A forced context loss switched to the static board and its Retry control restored WebGL. A simulated touch swipe scrolled the 390 px layout by 500 px.

The motion system added no dependencies. PCB traces reuse two instanced draw groups. The Three.js Clock warning originates in the installed React Three Fiber renderer, which constructs `new THREE.Clock()`. The existing Browserslist warning comes from the locked transitive `caniuse-lite` data. Neither warning required a dependency change for Phase 04.

Final ESLint, TypeScript, production build and all six regression tests passed. An isolated 1440 × 900 headless Chrome trace sampled 72 animation-frame intervals during the first 2,628 px of native scrolling on the local development server. After trace instancing, the measured median was 20.7 ms, p95 was 76.4 ms, and the maximum was 104.3 ms. This sample includes long frames and does not establish production FPS or physical-device performance. Lighthouse was outside the verification run.

## Phase 05

Centralized the public academic identity, added the About anchor and bento, organized 48 skills into six searchable categories and preserved five education records. Added five current-learning records and a print-friendly résumé at `/resume`. Numerical skill ratings and unsupported public project claims were removed. Original project content remains in the typed inventory for review, and all six Behance links remain available.

Browser inspection covered 390 × 844, 768 × 1024 and 1440 × 900 in both themes, with zero horizontal overflow. Checked search, filters, native skill disclosure, project evidence, the mobile menu, résumé navigation, the PCB control and the existing horizontal showcase. See the [owner review checklist](CONTENT_INVENTORY.md) for unconfirmed dates and course status, additional project evidence, certificate evidence and the approved CV PDF.

In isolated Chrome, reduced-motion emulation kept About active, selected native immediate scrolling, and showed the static board and regular project layout. The Print Resume button invoked the browser print action. Chrome generated one A4 page with the toolbar hidden. The test output was kept out of the public résumé assets. No production performance benchmark was run.

Final PowerShell lint, TypeScript checking, all nine automated tests and the production build passed. Both `/` and `/resume` are statically prerendered.

## Phase 06

Replaced the public showcase with four entries and kept the native horizontal track. Added the project explorer, web development collection and three static university case studies. The originals stay in the ignored `portfolio-reference/` directory. Published 19 optimized WebP copies, always sourced from the designated front image for covers. Removed four legacy projects and their associations from public views. No additional packages were installed.

The supplied details are incomplete. The public pages label theoretical ADC values separately, describe the evidence in photographs, and omit unverified results, completion dates and individual contributions. See the [evidence checklist](ASSETS_REQUIRED.md).

PowerShell lint, type checking, all 11 tests and the production build passed. Chrome verified the four-card horizontal track at 1440 × 900, combined category and search filtering, both Behance links, three direct case-study routes and front images, lightbox Next/Escape and focus return, and refresh. At 390 × 844 with emulated reduced motion the track reverted to the normal layout with zero horizontal overflow, and the light theme persisted to the résumé.

## Phase 07

Added a local Ctrl/Cmd+K palette, persistent English/Sinhala selection, a portfolio FAQ guide and new routes at `/card`, `/certificates` and `/github`. The palette indexes public records only. Typography, project titles, school names and verified claims remain consistent across languages. Third-party GitHub content uses its original text.

The digital card exports a vCard and uses the browser share and clipboard APIs where available. The locally generated QR image was decoded to `https://pasidu-dilshan.vercel.app/`. Public GitHub requests run server-side on demand with a 30-minute revalidation interval and a direct-profile fallback. No API keys, paid service or AI integration were added.

The local browser rendered live results for `kp-dilshan` and six repository links. Browser checks confirmed Ctrl+K search, keyboard project navigation, Sinhala persistence across refresh, vCard contents and the one published certificate. Two certificate images remain private pending name verification.

Mobile Chrome verification at 390 × 844 confirmed the guide opens, Escape returns focus to its button, light theme switches, and the document has no horizontal overflow. Automated checks cover removed-project exclusions, bilingual command search, vCard privacy, certificate visibility, and GitHub HTTP 429 and network failure behavior.

## Phase 08

The bilingual contact form submits to the Node.js contact API and retains its email fallback. Server validation, a honeypot and request size limits guard intake. A service-role-only PostgreSQL RPC saves valid inquiries and applies durable 15-minute duplicate and rate windows. Phase 09 can manage the inquiry statuses and publish content using the versioned Supabase tables and Storage policies. Typed repository data and local media continue to serve the public pages.

Windows PowerShell lint, type check, 18 tests and the production build passed. An isolated PostgreSQL WASM instance applied all three migrations and applied the reviewed seed twice. Five synthetic inquiries persisted. Duplicate and rate-limit checks passed, public roles were denied inquiry reads and RPC calls, and draft visibility and Storage policies passed against a modeled Supabase Storage schema.

Chrome at 1440 × 900 in English/dark and 390 × 844 in Sinhala/light verified required fields, keyboard focus and zero mobile overflow. The automated API test covers a thrown storage failure. See [backend setup](BACKEND_SETUP.md).

After the three migrations were applied to `pasidu-portfolio-v2`, the restarted port 3102 preview submitted `PHASE 08 TEST P08-3102-8F31` from Chrome. The form reported success and reset. A separate service-role query found exactly one matching row with status `new` and confirmed the saved fields. Duplicate retries returned 409, preserved the form values, and eventually returned 429 with `Retry-After: 900`. Invalid, cross-origin, and oversized requests returned 400, 403 and 413, respectively.

The hosted publishable key could query the profiles table, but PostgreSQL returned `42501` for inquiry reads and direct RPC execution. Both hosted Storage buckets had the expected visibility. An isolated preview configured with an unreachable endpoint returned unavailable and preserved the draft and email fallback. The signed-in `authenticated` role and file-level Storage rules were checked in the earlier isolated database test. The hosted test did not create an Auth user or upload files.

## Phase 09

Added owner sign-in, server-side session checks, a private single-UID allowlist and RLS for authenticated content and inquiry operations. The dashboard covers profiles, projects, categories, project media and associations, skills, education, certificates, résumé/CV, inquiries and site settings. Storage supports signed uploads, temporary private previews, and explicit public approval or withdrawal. Published website data can switch to Supabase after the reviewed seed and environment flag are configured. Phase 08 contact writes remain independent.

An isolated PostgreSQL instance applied migrations 00100–00500 and ran the managed seed twice. It verified owner edits, preservation of a synthetic Phase 08 inquiry, non-owner and anonymous restrictions, storage policy behavior, project and certificate draft/publication behavior, project archive and deletion, related skills and CV visibility.

Chrome at 390 × 844 verified the actual local login page and anonymous dashboard redirect, blocked media requests and mobile fit. A loopback Auth/Data API fixture verified owner login/logout, rejected a non-owner, and exercised no-store dashboard responses, inquiry status changes and project creation, publication and confirmed deletion. A separate public-route fixture returned HTTP 200 for published managed content and HTTP 404 for a draft. The hosted Phase 09 owner login, hosted content updates and real file uploads still need the configured owner account and hosted migrations. No hosted database change was made in Phase 09. Follow the [admin setup guide](ADMIN_SETUP.md).

### Phase 09 hosted seed audit

The hosted published snapshot matched 606 seed strings and exposed 15 exact UTF-8-as-CP437 mismatches across six existing project and education rows. The UTF-8 file now comes directly from Node rather than the PowerShell native-output pipeline. The targeted correction is kept under `supabase/repairs/` for review and manual application. An isolated PostgreSQL test repaired 14 deliberately corrupted values, preserved a simulated owner edit on the fifteenth, and changed zero fields on rerun.

## Phase 11 pre-deployment

The hosted managed publication snapshot matched all 621 verified seed strings, including the previously affected Unicode values. The existing production branch is held behind the release approval gate. See [deployment setup and rollback](DEPLOYMENT.md). Phase 10 remains deferred.

The approved Preview for `62860ba` was deployed with five branch-scoped variables. The release preflight served the home page, three engineering case studies, web collection, certificates, résumé, digital card, GitHub page and admin login from the configured local application. The preflight saved one labeled inquiry in hosted Supabase and removed only that test row. The anonymous dashboard redirected to login, anonymous uploads were denied, and the publishable key could not read inquiries. The release rollback references are documented in [DEPLOYMENT.md](DEPLOYMENT.md).

GitHub `main` fast-forwarded to the approved `62860ba` commit. Vercel marked production deployment `dpl_9e514ekweVyNks9T1jJn6cgidk77` Ready and assigned the existing production domain to it. Before release the owner confirmed saving the production Supabase Site URL. The managed snapshot had six published project records, 48 skills and one certificate. Eleven live routes returned HTTP 200. Anonymous dashboard requests redirected to login, anonymous media writes returned 403, and the publishable key could not read inquiries. A labeled production contact test returned HTTP 201 and was found exactly once in Supabase with status `new`. Only that test inquiry was removed. The previous Vercel deployment and Git rollback tag remain available.

Production browser checks switched from English to Sinhala and back, verified light and dark themes, and followed the homepage TITANX link to its case study. The cover and three gallery images loaded. Production owner login and logout require the owner's browser session.

## V2.1 visual refinement

The feature branch starts from production commit `62860ba` and retains the existing local deployment documentation edits. The hero now uses distinct portrait and engineering grid cells with a clipped PCB viewport. Mobile shows its calls to action above the visual row. The header has safe-area clearance, and the guide opens from the bottom of the page or from search. The original portrait stays in use with a limited alpha fade. The public UI renders English and ignores the legacy language preference. Managed content, stored Sinhala data, and owner authorization were preserved.

The board uses instanced detail and a DPR cap of 1.25. Browser tests on the local production build verified dark and light themes at widths 320, 360, 390, 430, 768, 1024, 1366 and 1920. No horizontal overflow, hero/header collision, portrait/PCB overlap, or guide/CTA overlap was detected. Desktop WebGL tests covered the exploded-view control, pause, offscreen rendering, forced context loss, and recovery. Reduced-motion checks used the static fallback. English project, résumé, certificates and admin login routes loaded, anonymous dashboard access redirected, and invalid contact input was rejected without sending an inquiry.

Lint, type checking, 21 tests, and the production build passed. Four before and four after screenshots were captured in an isolated Chrome profile. Local build preview uses port 3103. Physical mobile GPU performance and a fresh authenticated owner workflow were outside this visual verification. V2.1 has not been merged or deployed. The full Phase 10 audit remains deferred.

### Crimson Signal hero

The V2.1 PCB widget and its dedicated assets, mounting logic, and exploded-state test were retired. The hero now has a full-width procedural waveform behind the original portrait, with shader-driven depth, damped pointer/scroll variation, and a small pulse and point field. The English-only UI and the existing mobile navigation and guide behavior were preserved. Revisions after the first browser pass lifted the mobile waveform toward the shoulders, improved its contrast on ivory, and softened the outline of the light-theme portrait.

The local production build on port 3104 passed the requested eight desktop and mobile viewport sizes in both themes. Chrome also verified WebGL at 1366 and 390 pixels, the pause and offscreen states, forced context loss and retry, and the reduced-motion SVG fallback. The 2-second software-rendered Chrome sample measured a median browser frame interval of 6.9 ms on the test machine. Four before and four after screenshots plus two roughly 3.8-second clips are in `.npm-cache/crimson-signal/`. Lint, typecheck, all 20 remaining tests and the production build passed. Project, certificate, résumé, and admin login routes returned English pages, and invalid contact data returned 400 without saving an inquiry.

### V2.1 production release

On 23 December 2026, GitHub `main` was fast-forwarded to `2762f08104fec00a52e848365a288041641823f6`. Vercel reported the release Preview `dpl_AGo52sRd4Wi8JLrjSGvFZ4nn5Qg9` and Production `dpl_5JFckTk4zNF2XTYfXAdUFh1DgxPP` as Ready for that commit. The production deployment serves the existing domain. Vercel authentication protected the Preview, so rendered checks used the public production domain. The previous release remains available through the rollback references in [Deployment](DEPLOYMENT.md).

Release checks passed lint, typecheck, all 20 tests and a production build. On production, Chrome confirmed dark and light portrait composition, English markup, no horizontal overflow, and WebGL and the reduced-motion fallback at 390 × 844 and 1366 × 768. Motion pause, offscreen rendering, and recovery from forced context loss passed. The browser followed the homepage TITANX link and loaded the three gallery thumbnails and an enlarged image. Screenshots are available locally in `.npm-cache/crimson-signal-production/`.

The managed Supabase snapshot returned six published projects, 48 skills and one certificate. The public project, résumé, certificate and admin login pages responded successfully. Contact validation returned 400, cross-origin submission returned 403, and a valid synthetic inquiry returned 201 and persisted exactly once. Cleanup removed that test inquiry by ID and label. Anonymous dashboard access redirected to sign-in and anonymous media and inquiry access were rejected. A fresh authenticated owner sign-in and physical mobile GPU testing remain unverified. The full Phase 10 audit remains deferred.

## Professional CV and PDK business card

The approved PDF stays in the ignored extracted package. Preview it and the updated baseline résumé on localhost using the following PowerShell settings for the current shell.

```powershell
$env:PORTFOLIO_CONTENT_SOURCE = 'static'
$env:PORTFOLIO_LOCAL_CV_PATH = (Resolve-Path '.npm-cache/pdk-update-integration/cv/Pasidu_Dilshan_Kariyawasam_CV.pdf').Path
npm.cmd run dev -- --hostname localhost --port 3102
```

The local PDF endpoint is available only in `next dev` with the explicit file path. In a production build it returns 404, and the public site takes CV links from the published Supabase `cv` setting in managed mode. The `View CV` button uses the inline URL. With portfolio public storage the `Download CV` button supplies the approved filename to the provider. Managed mode still takes the existing published education, project and résumé records from Supabase.

After owner approval, use the [Admin Dashboard publishing steps](ADMIN_SETUP.md) to activate the new CV. To apply the verified factual updates to managed content, edit Education record `5` with the July 2025 start and expected 2029 graduation. Update the existing TITANX, SAR ADC and NE555 project case-study sections with the `My contribution` entries from `src/data/projects.ts`, keeping the current sections and media. In Settings and résumé, apply the summary and personal portfolio project entry from `src/data/resume.ts`. Save those specific records in the dashboard so existing owner edits are preserved.

The `/card` route embeds the supplied desktop and mobile PDK artwork, shares the site theme and uses the existing `/card/contact` download. The card's lettering and contact hotspots are fixed in the package. When contact details change, update the card package and the public profile together. The supplied two-sided print PDF remains in `.npm-cache/pdk-update-integration/card/print/` for review. The approved English-only public UI remains in place and stored Sinhala fields are preserved.

Local verification covered 360 × 800, 390 × 844 and 1440 × 900 card layouts, dark and light themes, the keyboard flip and Escape, reduced motion, and the share fallback. The QR decoded to the exact canonical URL from the displayed desktop and mobile reverse sides and the print PDF reverse side. The PNG and local CV responses matched their supplied assets. Browser printing rendered the online résumé as one A4 page. The production build was tested against a loopback Supabase fixture for published CV links, replacement, draft visibility, and a 404 for the development PDF endpoint. No hosted records or files were changed.

To undo local testing, stop the development server and remove the `PORTFOLIO_LOCAL_CV_PATH` and `PORTFOLIO_CONTENT_SOURCE` shell overrides. To roll back the code, reverse the CV/card changes separately from the existing local deployment notes. After a future CV publication, restoring the previous Admin `cv` URL and filename restores the previous download if that storage object is still available.

The card download and its server-rendered fallback now use `PDK_Business_Card_Both_Sides.zip`. One click from each card face produced one byte-identical ZIP in desktop and mobile Chromium tests. Each ZIP contained `PDK_Front.png` and `PDK_Back.png` at 2160 × 1200. Lint, typecheck, all 20 tests and the production build passed. The fix was applied locally.

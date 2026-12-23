# Crimson Circuit design system

The official palette comes from [the supplied reference](../portfolio-reference/color-palette.webp). Keep these values in `src/styles/tokens.css` and build components with the semantic tokens that follow.

| Palette token | Value | Use |
| --- | --- | --- |
| `--palette-background` | `#070505` | Dark canvas |
| `--palette-surface` | `#150E0E` | Dark panels and navigation base |
| `--palette-deep-burgundy` | `#3C090A` | Deep brand swatch |
| `--palette-burgundy` | `#5B0F11` | Selection and light theme pressed accents |
| `--palette-dark-crimson` | `#851116` | Light primary buttons and dark hover state |
| `--palette-accent` | `#A91118` | Dark primary buttons |
| `--palette-secondary-text` | `#D5CFCA` | Warm dark-theme body text |
| `--palette-text` | `#EBE8E7` | Dark-theme headings and labels |

## Themes and states

Dark is the default. Light uses warm paper surfaces, ink text and crimson accents. The theme button stores the choice under `pdk-theme` and the root layout restores it before paint. The native color scheme follows the active theme.

Use `--background`, `--surface`, `--surface-raised`, `--text`, `--text-secondary`, and `--muted` for readable content. Use `--accent` for small text and icons, `--action` with `--on-action` for primary buttons, `--control-line` for visible interactive borders and `--focus` for keyboard outlines. Decorative borders can use the lower-contrast `--line`.

Measured sRGB contrast ratios in the rendered browser are shown below. These are representative pairs, with no claim of an exhaustive audit.

| Pair | Dark | Light |
| --- | ---: | ---: |
| Main text on background | 16.68 | 15.92 |
| Secondary text on surface | 12.36 | 10.72 |
| Accent text on surface | 8.31 | 9.12 |
| Muted text on surface | 8.57 | 7.45 |
| Primary button text | 7.15 | 9.51 |
| Focus outline on background | 11.40 | 9.12 |
| Control border on background | 4.06 | 3.67 |
| Control border on surface | 3.81 | 3.91 |

## Type and assets

Space Grotesk is used for headings, Inter for copy and controls, and JetBrains Mono for technical details. Noto Sans Sinhala provides the Sinhala glyph fallback and the first family for content marked with `lang="si"`. The language switcher is outside this phase.

The four variable WOFF2 files and their SIL Open Font License texts live in `public/fonts/`. The Fontsource archive versions were Space Grotesk 5.3.1, Inter 5.3.2, JetBrains Mono 5.3.1 and Noto Sans Sinhala 5.3.1. `src/styles/fonts.css` defines local font faces, and the Sinhala subset is requested when Sinhala glyphs are present.

## Layout and components

- `Brand` provides the PDK monogram and full display name. The floating header uses translucency and blur only on the navigation surface.
- `BentoGrid` provides a balanced layout for skills and a featured layout for projects. At 768 px and wider the project matrix uses 7/5, 6/6 and 5/7 column spans. Smaller screens stack cards.
- `SectionHeading` keeps headings and descriptions consistent. The education list uses an open row layout and contact uses a split composition on wider screens.
- `button-primary`, `button-secondary`, and `button-icon` are shared variants. Buttons and navigation links have a 44 px minimum target height. Use visible labels for inputs and accessible names for icon-only controls.
- Mobile navigation switches at 900 px, closes on link selection and supports Escape. Keyboard focus is visible, and the skip link and anchor offsets accommodate the fixed header.
- `--gutter`, `--section-space`, `--content-max`, `--radius` and `--radius-small` define layout and surfaces. The grid and portrait circuit traces use static CSS. Existing role rotation and interactive transitions respect reduced-motion preferences.

## Cinematic homepage

- The title and visual use a 48/52 desktop split. On narrow screens the portrait sits between the academic identity and the description. The academic identity remains visible while interests rotate inside a fixed-height text mask.
- The transparent portrait uses a responsive WebP derivative of the supplied PNG. The lower mask blends the jacket into the surrounding scene while preserving the face and its proportions. The layer behind it uses the existing theme tokens with separate warm-paper and dark illumination treatments.
- The PDK entrance is optional, runs for about 1.2 seconds, and uses session storage. The overlay allows pointer input to pass through outside its Skip button. Escape and focus outside the overlay end the entrance.
- The board is a single lazily imported R3F canvas with reusable geometry and instanced connector details. The scene gets normalized pointer coordinates and animation state from the hero controller. It uses demand rendering when paused or offscreen, and a static circuit-board illustration for mobile, reduced motion or WebGL failure.

## Scroll and motion

- Scroll stays native. The header's scroll controller batches scroll work in one animation frame, remeasures section and gallery geometry after resize, and uses an intersection observer for one-time reveals. It updates the active anchor only when the section changes. Existing links still use native hashes and history.
- The header progress rail measures the document's actual scrollable length. The hero feeds normalized exit progress to CSS and the existing WebGL board. The board follows scroll first, layers restrained pointer movement on top, and uses the manual exploded switch to request full separation. The hero pause control freezes scroll-driven and idle motion while keeping navigation available.
- Skills use a responsive explorer with a sticky filter panel on large screens. Education draws a line through the date markers in DOM order. Headings, form fields and project media use reusable, progressively enhanced reveal attributes. All content has readable default styles before the motion controller runs.
- The six projects remain in a single semantic list of articles. At 1024 px and at least 690 px tall, natural vertical scrolling moves the sticky track horizontally over a bounded distance. Arrow controls and keyboard focus bring a project into view without rewriting the page hash. Smaller and reduced-motion viewports use a normal scrolling grid.
- The system uses CSS and browser APIs with the existing R3F renderer. No extra motion library or custom scrolling engine is required. Use `src/lib/scroll-motion.ts` for thresholds and progress math and `src/styles/scroll-experience.css` for timings, easing, staggering and responsive rules.
- Reduced motion uses immediate native anchors, a static board, a normal project grid and no decorative reveal or parallax motion. A lost WebGL context swaps to the illustration and shows a retry button on eligible desktop devices.

## Personal profile and résumé

- About uses an asymmetric bento layout with the biography and academic identity first, followed by interests and actions. It participates in the same native anchor and active-section system.
- The explorer shows six categories and uses native details for skill disclosures and additional entries. Search and category selection filter the same public records, with a live result count and an empty-state reset.
- The résumé route has a separate toolbar and readable reading order. Print CSS uses an A4 layout, white paper, dark type and no interactive toolbar. Verified project evidence remains linked.

## Smart features

- The palette and local guide use the native modal dialog. The search field uses a listbox with an active descendant, and Escape restores focus to the trigger on dismissal.
- Since V2.1, the public document uses `lang="en"` and ignores saved `pdk-language` values. The owner editor retains its Sinhala content fields and local font support.

## V2.1 hero refinements before Crimson Signal

The portrait and engineering board occupy separate grid cells. The board viewport clips both WebGL and SVG output, so changes in rotation or part separation cannot cross into the portrait. Mobile places both primary actions before the visual row. The header reserves clearance that includes the safe-area inset. The portfolio guide is an in-flow control and is also available in the command palette.

The original transparent portrait stays in use. Only narrow side edges and the lower suit are faded with alpha masks. The light theme uses a smoother lower transition and weaker background lighting. The board uses a chamfered laminate, modeled mounting holes and metallic annular rings, instanced traces and components, a conceptual antenna and a layered USB connector. It is a conceptual visualization and has no manufacturing specification.

WebGL remains lazy and is limited to eligible desktop pointers. The static board is used for touch layouts, reduced motion, and a lost WebGL context. Desktop DPR is capped at 1.25 and active rendering pauses when the board is offscreen, the tab is hidden or the user pauses motion.

## V2.1 Crimson Signal

The hero portrait remains the foreground subject. A full-bleed, borderless depth field suggests an oscilloscope trace through parallel lines, a traveling pulse and a small set of signal-bound points. The left text area stays quiet. A soft exclusion mask opens space beneath the portrait while the original transparent photo occludes the background. The same field flows behind the centered portrait on narrow layouts. Warm ivory and rose provide the light treatment, and dark burgundy with restrained crimson provides the dark treatment.

The entrance reveals the name and portrait first, then brings in ambient light and the signal. CTA links are usable immediately. Shader uniforms drive pointer and scroll damping and time-based movement without React updates per frame. The field uses two geometry batches, a DPR cap of 1 on narrow screens and 1.25 on larger screens, and a matching static illustration for reduced motion, data-saver sessions, constrained devices and WebGL context loss.
- The digital card prints no private address or phone in its downloadable contact file. Optional features reuse the portfolio surface, button and focus tokens.

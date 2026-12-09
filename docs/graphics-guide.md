# Graphics, diagrams and animation

For agents and humans who build figures, Vue diagram components (for example `shared/components/FleetRuntimeDemo.vue`), SVG, Mermaid and click animations. Use it with [deck-checklist.md](deck-checklist.md).

## Keep (patterns that worked)

- **One figure over the full width** for a dense idea, not two half-figures side by side (9e88beb).
- **Calm motion.** Animation shows a change of state; it never moves the layout around it (ec65330, feccaf9). Building blocks that only need to appear get no animation; switch between sketches with a plain cross-fade (60216f7).
- **Mockups look like the real app**: same shape, dots, header, arrowheads visible (6f9e941, 0382def).
- **One icon family, one formation.** Related icons share position, shape and size (8e9a0ed).
- **Self-hosted fonts**, so the deck renders the same offline and in screenshots (32da087).
- **Reuse with props** instead of copying a component and hardcoding text (transcript 6271dcbb, 2026-11-14).
- **Step 1 shows at once.** A slide with clicks never opens with everything greyed out: click 0 shows the first step, later steps come on click (PR #16).

## Recurring failures and their guard

| Failure | Source | Guard |
| --- | --- | --- |
| Content pushes the footer off the slide or clips a pill | 4d8b672, 79c931b, 4dba43e; transcript 6271dcbb (2026-11-14) | `pnpm shot` the **last click** of each changed slide; footer must be visible. |
| Text appears before the animation it explains (pill up while the packet still travels) | transcript 6271dcbb (2026-11-14) | One `v-click` step per message; the conclusion gets its own click after the motion ends. Set `clicks:` explicitly when a GSAP timeline spans several steps. |
| Slide empty until the first click | transcript 6271dcbb (2026-11-14) | The slide makes sense at click 0. |
| Low contrast or tiny labels on a projector | 376ec11 | Labels at least body size (0.85rem); check both themes; no meaning carried by colour alone. |
| Elements in a figure do not line up | 64c27e4, b11fbd4 | Shared grid or one SVG `viewBox`; measure, do not eyeball. |
| Height jumps between animation steps | 4dba43e, c798377 | Reserve `min-height` for the tallest step, measured with the real fonts. |
| Wrong terms (`klynge`, `AI` in Norwegian) | 64b15e8; deck-checklist «Language» | `pnpm lint:words`, run in CI. |
| Pushed before `pnpm check` passed | transcript 6271dcbb (2026-11-14) | Run `pnpm check` and read the result before every push. |

## Rules for new graphics

1. Sketch the end state first, then add clicks. Each click adds one idea.
2. Use theme variables (`--nais-*`), never fixed colours, so light and dark both work.
3. Prefer an SVG with one `viewBox` or a Vue component over Mermaid when layout matters; Mermaid is fine for quick flows but its layout is not under control.
4. Respect `prefers-reduced-motion` in GSAP and CSS animation.
5. Before review, screenshot every click state of the changed slides, not only the last.
6. Arrows always show a line: the shaft is at least 2× the arrowhead length, and each deck uses one shared arrowhead marker (`refX="10" markerWidth="7" markerUnits="userSpaceOnUse"`). Stop the line about 2px short of the target box.

## Automated checks

- **Vocabulary lint**: `pnpm lint:words` flags «klynge» and standalone «AI» in `presentations/*/slides.md` and `shared/components/*.vue`, printing `file:line`. Proper names such as «Vertex AI» are on a short allowlist in `scripts/lint-words.sh`. Runs in CI; its test is `pnpm test:scripts`.
- **Overflow and footer detector, click-state screenshots**: `pnpm layout:check` in #18 renders every click state of the changed decks, fails on overflow or a hidden footer, and uploads screenshots per click state.

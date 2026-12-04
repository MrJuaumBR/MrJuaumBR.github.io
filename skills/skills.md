# I (A Human) am creating those skills for future projects

What I mean by future projects: future AI-built websites and tools in the same ecosystem. Share semantic design tokens, accessibility, responsive behavior, and reusable interaction rules—but do not force every site to use the same skin. The main website keeps its own catalog; other ecosystem sites may have unique skins and art direction.

So for that, here we go!

# Skills
## Theme and Pallete System
[Theme and Pallete](./theme-pallete.md)

## Needed External Libraries
[External Libraries](./external-libs.md)

## Things to Think about on the site and Rules
[QoL and Rules](./qol-rules.md)

## Style Policy
[Style Policy](./style-policy.md)

The main website includes One Piece Ocean (`piece-ocean`) with a living, gently animated sea and sky, and Kaiju War with palette-aware animated energy. Kaiju effects follow the selected skin palette and mode; both backgrounds stay behind content and respect reduced motion. Other sites can define their own skins. See the Style Policy, Theme and Palette System, and QoL and Rules.

Preferred interaction and visual references include themed skeleton loaders, accessible tooltips, sliders, dropdowns, branched menus, and responsive side-by-side layouts. Optional React Bits examples include Neon Logo, Gradient ASCII, Halftone Reveal, Branched Menu, Comet Dial, Glide Select, Spring Check, and Shape Waves. See `qol-rules.md` and `external-libs.md`; these are patterns to adapt, not mandatory dependencies.

## Universal shared assets
Use `universal-global.css` and `universal-global.js` as reusable starting points when they fit a future project; adapt or omit site-specific presentation controls rather than forcing every microsite into the main website's appearance. Together, these files provide the floating appearance launcher and draggable NCheats-style settings window; named, dark/light-ready palettes and custom accent color; a responsive vertical-navigation layout; skin and per-skin persistence; English (US)/Português (Brasil) localization; the scroll-to-top control with a 30–170% speed slider; animated-border preferences; accessible timed notifications; and reusable app windows. The JavaScript embeds its locale dictionary so the runtime needs no extra translation file. When used, load the CSS after project styles and the JavaScript after the page and its legacy project scripts. Extend translations as new page copy is added. See `theme-pallete.md`, `qol-rules.md`, and `style-policy.md` for integration contracts and site-specific guidance.

## Skills and component integration brief
The ecosystem now includes a reusable component vocabulary for future websites and tools. **P0 core UI**: design tokens, typography, spacing, reduced-motion handling, skeleton loading, sortable/searchable data tables, toast notification stacks, command palettes, searchable dropdowns, and accessible keyboard/focus behavior. **P1 polish**: rich text editing with sanitized paste and source view, labelled/copyable code blocks, and original time-driven motion studies for Paper Widgets, Buttons Five Ways, Glass Widgets, and Flow Tab Bar. **P2 optional**: dither/riso backgrounds, Neo-Japan skin, holographic cards, integration beams, and a GitHub star callout.

## Projectium
[Projectium](https://mrjuaumbr.github.io/Projectium/) is the ecosystem's local-first visual planning canvas. It is a static HTML/CSS/vanilla JavaScript ES-module app for tasks, notes, checklists, references, scripts, charts, groups, media, contacts, datetimes, shortcuts, and connections. Repository: [MrJuaumBR/Projectium](https://github.com/MrJuaumBR/Projectium). It is hosted from a subpath and keeps workspace data in the browser or optional linked files; it has no account, cloud sync, server-side API, or build step.

## Reference inventory
- UberDesigner motion studies: [Paper Widgets](https://uberdesigner.ai/t/paper-widgets), [Buttons Five Ways](https://uberdesigner.ai/t/buttons-five-ways), [Glass Widgets](https://uberdesigner.ai/t/glass-widgets), [Flow Tab Bar](https://uberdesigner.ai/t/flow-tab-bar). These gated prompts are represented by derived briefs only; do not claim frame-exact parity or scrape them.
- Design.dev components: [Dither Shader Background](https://design.dev/templates/components/dither-shader-background/), [Skeleton Loading Screen](https://design.dev/templates/components/skeleton-loading-screen/), [Data Table](https://design.dev/templates/components/data-table/), [Toast Notification Stack](https://design.dev/templates/components/toast-notification-stack/), [Command Palette](https://design.dev/templates/components/command-palette/), [Searchable Dropdown](https://design.dev/templates/components/searchable-dropdown/), [Rich Text Editor](https://design.dev/templates/components/rich-text-editor/), [Holographic Card](https://design.dev/templates/components/holographic-card/), and [Integration Beams](https://design.dev/templates/components/integration-beams/).
- Uiverse references: [Wet Lionfish](https://uiverse.io/solowzrd/wet-lionfish-63) for the Neo-Japan skin, [Ugly Mule](https://uiverse.io/Yaya12085/ugly-mule-59) for code blocks, and optional [Bright Chicken](https://uiverse.io/elijahgummer/bright-chicken-11) for a GitHub star add-on.


## New main-site skin skills
The unified [Theme and Palette](./theme-pallete.md) specification includes the Comic Dither risograph poster skin with four palettes: Ultramarine, Teal · Sunflower, Noir · Red, and Moss · Lilac.

It also includes the Neo-Japan / Neo-Tokyo cyber-shrine skin with four palettes: Sakura Neon, Shrine Cyan, Torii Red, and Gold Leaf.

Both skins use `skin-*`, `theme-dark`/`theme-light`, and `palette-a` through `palette-d`; all components consume semantic `--color-*` tokens. `animatedBorder` and `backgroundMotion` remain independent and honor reduced motion.

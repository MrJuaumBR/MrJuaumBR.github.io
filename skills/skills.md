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

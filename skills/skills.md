# I (A Human) am creating those skills for future projects

What i mean by future projects? Basically future AI project that i may be using the same style as my website, so i can create an ecosystem cappable of being relationed beetween them without styles to different beetween them.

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

The shared skin guidance includes Piece Ocean's gently animated waves, clear sky, passing clouds and birds, plus Kaiju War's vivid blue Tesla-coil-style lightning. Both effects must remain behind content and respect reduced-motion preferences; see the Style Policy, Theme and Palette System, and QoL and Rules.

## Universal shared assets
Copy `universal-global.css` and `universal-global.js` from the repository root into future projects. Together, these two files are the implementation of the ecosystem contract: they provide the floating appearance launcher and draggable NCheats-style settings window; named, dark/light-ready palettes and custom accent color; a reusable responsive vertical-navigation layout; skin and per-skin persistence; English (US)/Português (Brasil) localization; the scroll-to-top control that appears after 300px of scrolling with a 30–170% speed slider; animated-border preferences; accessible timed success/danger/warn/info notifications; and reusable draggable/minimize/maximize/close app windows. The JavaScript embeds its locale dictionary so the shared runtime needs no extra translation file. Load the CSS after project styles and the JavaScript after the page and its legacy project scripts. The English/Portuguese translation catalog should be extended as new page copy is added. See `theme-pallete.md`, `qol-rules.md`, and `style-policy.md` for integration contracts and safety guidance.

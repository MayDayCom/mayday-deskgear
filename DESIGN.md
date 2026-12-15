# MAYDAY website design

## 2026-12-15 · Installation pages

- Use Deskgear lavender #b3acff on #0b1012. The product preview uses a dotted surface and a subtle tinted glow.
- Keep the original Korean and English headlines. Use locally served Pretendard with a system fallback. See the OFL notice alongside the font.
- Group the section links on the left. Keep the OBI/PXL switch and language link together on the right. Below 901px put section links on the second row.
- Preserve all installer controls, confirmation gates, download paths, counters and firmware metadata. Keep original image links as fallbacks for the zoom dialog.
- Preview 30 combinations of five themes and six functions, with synchronized galleries and enlarged screenshots.

[Verification and rollback](docs/web-20261215.md)

## Historical design · 2026-12-06

Approved direction: Apple-inspired product and PXL-theme presentation.

Reference: https://getdesign.md/apple/design-md

The approved preview is the implementation reference; this expands it to all existing Korean and English content.

## Tokens

- Canvas: #ffffff; surfaces #f5f5f7 / #fafafc; ink #1d1d1f; muted #64646b; border #dcdce1; primary #0066cc on white.
- Typeface: Inter if available, then the approved system sans stack and Korean fallback. No font downloads required.
- Display: 62px OBI / 48px Deskgear desktop, 38px / 36px mobile; weight 600–650. Body 15px, supporting copy 12–14px, functional labels at least 11px.
- Grid: max 1200px; desktop gutters 48px per side, phone 20px. Main breakpoint 650px, installation columns collapse at 800px, navigation at 1100px.
- Radius: buttons 8px, panels 12px. Deskgear hero action is a pill; product bezel uses its own 24px radius and the only soft product shadow.
- Focus: visible 3px ring; motion respects prefers-reduced-motion; measurements use tabular numerals.

## Content and behavior

Keep the original installer IDs, hardware confirmations, all firmware/version/transfer modules and counters. All firmware files remain unchanged. Gallery and reference content stays available in both languages. No decorative diagonal arrows or extra instruction banners. Browser review and regression checks are recorded in docs/web-redesign.md.

## Detector review

Inter is pinned by the approved reference. The connector indicator is a literal port pointer, not a decorative card accent. Small functional labels were increased after the detector review. Existing installer overlays keep their established control styles and behavior.

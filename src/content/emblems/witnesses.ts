/** Emblems: inner SVG markup on a 64 by 64 grid. See index.ts for the classes. */
export const witnesses: Record<string, string> = {
  'jw-understanding': `
    <rect class="e-soft" x="18" y="8" width="28" height="48"/>
    <path class="e-line" d="M14 56 V6 H50 V56"/>
    <path class="e-line" d="M24 14 h16 v14 h-16 Z M24 34 h16 v14 h-16 Z"/>
    <circle class="e-accent" cx="43" cy="32" r="3"/>
    <path class="e-line" d="M4 56 H60"/>`,
  'jw-governing-body': `
    <path class="e-soft" d="M18 10 H46 L34 32 L46 54 H18 L30 32 Z"/>
    <path class="e-line" d="M18 10 H46 L34 32 L46 54 H18 L30 32 Z"/>
    <path class="e-ink" d="M12 6 H52 V11 H12 Z M12 53 H52 V58 H12 Z"/>
    <path class="e-accent" d="M22 50 L32 40 L42 50 Z"/>
    <path class="e-accent-line" d="M32 34 V40"/>`,
  'jw-new-world-translation': `
    <path class="e-soft" d="M8 14 Q20 8 32 16 Q44 8 56 14 V50 Q44 44 32 52 Q20 44 8 50 Z"/>
    <path class="e-line" d="M8 14 Q20 8 32 16 Q44 8 56 14 V50 Q44 44 32 52 Q20 44 8 50 Z"/>
    <path class="e-line" d="M32 16 V52 M14 22 q6 -2 12 1 M14 30 q6 -2 12 1 M14 38 q6 -2 12 1 M38 23 q6 -3 12 -1 M38 39 q6 -3 12 -1"/>
    <circle class="e-accent-line" cx="44" cy="30" r="6"/>`,
  'jw-jesus-michael': `
    <path class="e-soft" d="M14 40 L14 20 L24 30 L32 14 L40 30 L50 20 V40 Z"/>
    <path class="e-line" d="M14 40 L14 20 L24 30 L32 14 L40 30 L50 20 V40 Z"/>
    <rect class="e-ink" x="14" y="42" width="36" height="5"/>
    <circle class="e-accent" cx="32" cy="10" r="4"/>
    <path class="e-line" d="M8 56 H56 M4 46 Q0 30 8 18 M60 46 Q64 30 56 18"/>`,
  'jw-trinity-spirit': `
    <circle class="e-soft" cx="32" cy="22" r="14"/>
    <circle class="e-line" cx="32" cy="22" r="14"/>
    <circle class="e-line" cx="22" cy="40" r="14"/>
    <circle class="e-line" cx="42" cy="40" r="14"/>
    <circle class="e-accent" cx="32" cy="34" r="4"/>`,
  'jw-hope-death': `
    <path class="e-soft" d="M14 44 a18 18 0 0 1 36 0 Z"/>
    <path class="e-accent-line" d="M14 44 a18 18 0 0 1 36 0"/>
    <path class="e-line" d="M4 44 H60 M32 18 V8 M14 26 L7 19 M50 26 L57 19"/>
    <path class="e-line" d="M10 52 H54 M20 58 H44"/>`,
  'jw-sharing': `
    <rect class="e-soft" x="10" y="26" width="44" height="30"/>
    <path class="e-line" d="M10 26 H54 V56 H10 Z M6 18 H58 V26 H6 Z"/>
    <path class="e-accent" d="M28 18 h8 V56 h-8 Z"/>
    <path class="e-line" d="M32 18 C20 18 16 6 24 6 C30 6 32 12 32 18 C32 12 34 6 40 6 C48 6 44 18 32 18"/>`,
};

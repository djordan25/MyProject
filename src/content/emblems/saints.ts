/** Emblems: inner SVG markup on a 64 by 64 grid. See index.ts for the classes. */
export const saints: Record<string, string> = {
  // Mountains over a valley, and the road into it
  'lds-understanding': `
    <path class="e-soft" d="M4 46 L22 16 L34 34 L42 24 L60 46 Z"/>
    <path class="e-line" d="M4 46 L22 16 L34 34 L42 24 L60 46"/>
    <path class="e-line" d="M16 26 l6 5 l6 -5"/>
    <path class="e-line" d="M4 46 H60 M12 60 C16 53 34 55 30 46 M26 60 C30 55 42 54 36 46"/>
    <circle class="e-accent" cx="48" cy="12" r="5"/>`,
  // A grove, with light coming down between the trees
  'lds-first-vision': `
    <path class="e-soft" d="M28 4 H36 L42 56 H22 Z"/>
    <path class="e-accent-line" d="M28 4 L22 50 M36 4 L42 50"/>
    <path class="e-line" d="M12 12 L4 30 H9 L3 44 H21 L15 30 H20 Z M12 44 V56"/>
    <path class="e-line" d="M52 12 L44 30 H49 L43 44 H61 L55 30 H60 Z M52 44 V56"/>
    <path class="e-line" d="M4 56 H60"/>
    <circle class="e-ink" cx="32" cy="44" r="3"/>
    <path class="e-ink" d="M28 56 Q28 48 32 48 Q36 48 36 56 Z"/>`,
  // Metal plates held by three rings
  'lds-book-of-mormon': `
    <rect class="e-soft" x="18" y="10" width="38" height="44" rx="2"/>
    <rect class="e-line" x="18" y="10" width="38" height="44" rx="2"/>
    <path class="e-line" d="M22 58 H60 V14"/>
    <path class="e-line" d="M28 20 H48 M28 27 H48 M28 34 H48 M28 41 H42"/>
    <circle class="e-accent-line" cx="17" cy="18" r="6"/>
    <circle class="e-accent-line" cx="17" cy="32" r="6"/>
    <circle class="e-accent-line" cx="17" cy="46" r="6"/>`,
  // A rolled papyrus with a gap in the middle of its picture
  'lds-abraham': `
    <path class="e-soft" d="M12 14 H52 V50 H12 Z"/>
    <path class="e-line" d="M12 14 H52 M12 50 H52"/>
    <path class="e-line" d="M12 10 a4 4 0 0 0 -4 4 V50 a4 4 0 0 0 8 0 V14 a4 4 0 0 0 -4 -4 M52 10 a4 4 0 0 0 -4 4 V50 a4 4 0 0 0 8 0 V14 a4 4 0 0 0 -4 -4"/>
    <path class="e-accent" d="M22 24 Q28 17 34 24 Q28 31 22 24 Z"/>
    <circle class="e-ink" cx="28" cy="24" r="2.2"/>
    <path class="e-line" d="M40 19 V29 M44 19 V29 M22 37 H30 M35 37 H44 M22 43 H27 M33 43 H44"/>`,
  // A line with no beginning and no end, and a light at the center of it
  'lds-god': `
    <circle class="e-soft" cx="32" cy="32" r="19"/>
    <path class="e-line" d="M32 32 C41 17 60 18 60 32 C60 46 41 47 32 32 C23 17 4 18 4 32 C4 46 23 47 32 32 Z"/>
    <path class="e-accent" d="M32 20 L35 29 L44 32 L35 35 L32 44 L29 35 L20 32 L29 29 Z"/>
    <path class="e-accent-line" d="M32 5 V10 M32 54 V59"/>`,
  // The curtain torn from top to bottom
  'lds-grace': `
    <path class="e-soft" d="M12 10 H30 Q24 24 29 34 Q22 46 24 56 H12 Z"/>
    <path class="e-soft" d="M52 10 H34 Q40 24 35 34 Q42 46 40 56 H52 Z"/>
    <path class="e-line" d="M12 10 H30 Q24 24 29 34 Q22 46 24 56 H12 Z M52 10 H34 Q40 24 35 34 Q42 46 40 56 H52 Z"/>
    <path class="e-ink" d="M6 5 H58 V10 H6 Z"/>
    <path class="e-line" d="M18 16 V50 M46 16 V50"/>
    <path class="e-accent" d="M32 26 Q36 34 35 44 L37 56 H27 L29 44 Q28 34 32 26 Z"/>`,
  // Two people at one table, with a book between them
  'lds-sharing': `
    <circle class="e-soft" cx="14" cy="18" r="7"/>
    <circle class="e-soft" cx="50" cy="18" r="7"/>
    <circle class="e-line" cx="14" cy="18" r="7"/>
    <circle class="e-line" cx="50" cy="18" r="7"/>
    <path class="e-line" d="M4 44 Q4 29 14 29 Q22 29 23 38 M60 44 Q60 29 50 29 Q42 29 41 38"/>
    <path class="e-ink" d="M2 44 H62 V48 H2 Z"/>
    <path class="e-line" d="M10 48 V60 M54 48 V60"/>
    <path class="e-accent" d="M22 40 Q28 36 32 39 Q36 36 42 40 V44 H22 Z"/>`,
};

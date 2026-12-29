/** Emblems: inner SVG markup on a 64 by 64 grid. See index.ts for the classes. */
export const hindu: Record<string, string> = {
  // An oil lamp in a niche at home
  'hin-understanding': `
    <path class="e-soft" d="M12 58 V30 Q12 8 32 5 Q52 8 52 30 V58 Z"/>
    <path class="e-line" d="M12 58 V30 Q12 8 32 5 Q52 8 52 30 V58"/>
    <path class="e-line" d="M6 58 H58"/>
    <path class="e-accent" d="M32 17 Q40 27 37 34 Q35 38 32 38 Q29 38 27 34 Q24 27 32 17 Z"/>
    <path class="e-ink" d="M18 40 H46 Q44 51 34 52 V55 H40 V58 H24 V55 H30 V52 Q20 51 18 40 Z"/>`,
  // Long palm leaves tied between two boards, with a cord through them
  'hin-scriptures': `
    <path class="e-ink" d="M5 15 H59 V21 H5 Z M5 45 H59 V51 H5 Z"/>
    <path class="e-soft" d="M7 21 H57 V45 H7 Z"/>
    <path class="e-line" d="M7 21 V45 M57 21 V45 M7 27 H57 M7 33 H57 M7 39 H57"/>
    <path class="e-accent-line" d="M23 10 V56 M41 10 V56 M23 10 Q32 2 41 10 M23 56 Q19 60 15 58 M41 56 Q45 60 49 58"/>
    <circle class="e-accent" cx="23" cy="18" r="2.6"/>
    <circle class="e-accent" cx="41" cy="18" r="2.6"/>`,
  // One sun seen in many bowls of water
  'hin-one-god': `
    <circle class="e-accent" cx="32" cy="17" r="8"/>
    <path class="e-accent-line" d="M32 3 V5.5 M18 17 H20.5 M43.5 17 H46 M22 7 L23.8 8.8 M42 7 L40.2 8.8 M22 27 L23.8 25.2 M42 27 L40.2 25.2"/>
    <path class="e-soft" d="M3 42 H21 Q20 54 12 54 Q4 54 3 42 Z M23 42 H41 Q40 54 32 54 Q24 54 23 42 Z M43 42 H61 Q60 54 52 54 Q44 54 43 42 Z"/>
    <path class="e-line" d="M3 42 H21 Q20 54 12 54 Q4 54 3 42 Z M23 42 H41 Q40 54 32 54 Q24 54 23 42 Z M43 42 H61 Q60 54 52 54 Q44 54 43 42 Z"/>
    <circle class="e-accent" cx="12" cy="47" r="2.6"/>
    <circle class="e-accent" cx="32" cy="47" r="2.6"/>
    <circle class="e-accent" cx="52" cy="47" r="2.6"/>
    <path class="e-line" d="M4 59 H60"/>`,
  // A wheel that turns, and one path that leads out of it
  'hin-karma': `
    <circle class="e-soft" cx="27" cy="36" r="21"/>
    <circle class="e-line" cx="27" cy="36" r="21"/>
    <circle class="e-line" cx="27" cy="36" r="15"/>
    <path class="e-line" d="M27 21 V51 M12 36 H42 M16.4 25.4 L37.6 46.6 M16.4 46.6 L37.6 25.4"/>
    <circle class="e-ink" cx="27" cy="36" r="4"/>
    <path class="e-accent-line" d="M42 21 L58 5 M47 5 H58 V16"/>`,
  // The elephant in the story of the blind men
  'hin-all-paths': `
    <path class="e-soft" d="M10 34 Q10 17 27 17 H36 Q38 10 46 11 Q56 12 56 23 V44 Q56 50 61 49 Q60 55 54 54 Q49 53 49 45 V36 Q46 38 43 37 V56 H34 V44 H23 V56 H14 V44 Q10 41 10 34 Z"/>
    <path class="e-line" d="M10 34 Q10 17 27 17 H36 Q38 10 46 11 Q56 12 56 23 V44 Q56 50 61 49 Q60 55 54 54 Q49 53 49 45 V36 Q46 38 43 37 V56 H34 V44 H23 V56 H14 V44 Q10 41 10 34 Z"/>
    <path class="e-line" d="M10 28 Q5 32 6 41"/>
    <path class="e-accent" d="M37 16 Q29 17 30 27 Q32 35 39 33 Q44 30 42 22 Q41 17 37 16 Z"/>
    <circle class="e-ink" cx="49" cy="21" r="1.9"/>
    <path class="e-accent-line" d="M48 37 Q44 43 38 40"/>
    <path class="e-line" d="M4 58 H60"/>`,
  // A shelf of small shrines, and a cross that doesn’t stand on it
  'hin-jesus': `
    <path class="e-soft" d="M5 28 V18 Q5 11 11 9 Q17 11 17 18 V28 Z M47 28 V18 Q47 11 53 9 Q59 11 59 18 V28 Z"/>
    <path class="e-line" d="M5 28 V18 Q5 11 11 9 Q17 11 17 18 V28 M47 28 V18 Q47 11 53 9 Q59 11 59 18 V28"/>
    <path class="e-line" d="M2 28 H22 M42 28 H62 M6 28 V34 M18 28 V34 M46 28 V34 M58 28 V34"/>
    <path class="e-ink" d="M11 16 L13 21 H9 Z M53 16 L55 21 H51 Z"/>
    <path class="e-accent" d="M29 6 H35 V20 H45 V26 H35 V56 H29 V26 H19 V20 H29 Z"/>
    <path class="e-line" d="M14 60 Q32 48 50 60"/>`,
  // The bridge that a poet said he had crossed
  'hin-sharing': `
    <path class="e-soft" d="M4 40 Q32 14 60 40 V48 H50 Q32 28 14 48 H4 Z"/>
    <path class="e-line" d="M4 40 Q32 14 60 40 M4 48 H14 Q32 28 50 48 H60 M4 40 V48 M60 40 V48"/>
    <path class="e-line" d="M20 30 V41 M32 27 V38 M44 30 V41"/>
    <path class="e-accent" d="M49 8 H53 V14 H59 V18 H53 V30 H49 V18 H43 V14 H49 Z"/>
    <path class="e-ink" d="M5 27 H19 Q18 33 12 33 Q6 33 5 27 Z"/>
    <path class="e-accent" d="M12 13 Q16 19 15 22 Q14 25 12 25 Q10 25 9 22 Q8 19 12 13 Z"/>
    <path class="e-line" d="M6 57 Q12 53 18 57 Q24 61 30 57 Q36 53 42 57 Q48 61 58 56"/>`,
};

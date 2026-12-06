export interface DayPalette {
  id: string;
  label: string;
  accent: string;
  accent2: string;
  accent3: string;
  neon: string;
}

/**
 * Classic developer-portfolio pairing: navy (#0a192f) + mint accent (#64ffda).
 * accent2 is a slightly desaturated teal for borders, shadows, and depth.
 */
const PROFESSIONAL: Omit<DayPalette, 'id' | 'label'> = {
  accent: '#64ffda',
  accent2: '#52a396',
  accent3: '#8aebd8',
  neon: '#64ffda',
};

/** Index = JavaScript getDay() (0 Sunday … 6 Saturday). */
export const DAY_PALETTES: DayPalette[] = [
  { id: 'sunday', label: 'Sunday', ...PROFESSIONAL },
  { id: 'monday', label: 'Monday', ...PROFESSIONAL },
  { id: 'tuesday', label: 'Tuesday', ...PROFESSIONAL },
  { id: 'wednesday', label: 'Wednesday', ...PROFESSIONAL },
  { id: 'thursday', label: 'Thursday', ...PROFESSIONAL },
  { id: 'friday', label: 'Friday', ...PROFESSIONAL },
  { id: 'saturday', label: 'Saturday', ...PROFESSIONAL },
];
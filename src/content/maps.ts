/**
 * Places the lessons name, with their coordinates (checked against OpenStreetMap and, for ancient sites, the Pleiades
 * gazetteer; Ghadir Khumm is placed at al-Juhfa, the nearest site either one records), and the places to show on each lesson's map.
 * A map only ever shows a place its lesson mentions: the list is checked against the lesson text by a test.
 */
export interface Place {
  name: string;
  lat: number;
  lon: number;
  /** Other spellings to look for in the lesson text. */
  also?: string[];
}

const place = (name: string, lat: number, lon: number, also?: string[]): Place => ({ name, lat, lon, also });

export const PLACES: Place[] = [
  place('Jerusalem', 31.78, 35.22), place('Mecca', 21.42, 39.83), place('Medina', 24.47, 39.61), place('Rome', 41.9, 12.5),
  place('Damascus', 33.51, 36.29), place('Antioch', 36.2, 36.16), place('Bethlehem', 31.7, 35.2), place('Nazareth', 32.7, 35.3),
  place('Nineveh', 36.36, 43.15), place('Nicaea', 40.43, 29.72), place('Athens', 37.98, 23.73), place('Babylon', 32.54, 44.42, ['Babel']),
  place('Cairo', 30.04, 31.24), place('Karbala', 32.62, 44.02), place('Ghadir Khumm', 22.71, 39.15), place('Corinth', 37.91, 22.88),
  place('Najran', 17.54, 44.23), place('Kufa', 32.03, 44.4), place('Alexandria', 31.2, 29.92), place('Caesarea', 32.5, 34.89),
  place('Ephesus', 37.94, 27.34), place('Badr', 23.78, 38.79), place('Lahore', 31.55, 74.34), place('Samarra', 34.2, 43.87),
  place('Khaybar', 25.7, 39.29), place('Najaf', 32.0, 44.34), place('Constantinople', 41.01, 28.98), place('Istanbul', 41.01, 28.98),
  place('Delphi', 38.48, 22.5), place('Carthage', 36.85, 10.32), place('Edessa', 37.16, 38.79), place('Gaza', 31.5, 34.47),
  place('Srinagar', 34.08, 74.8), place('Basra', 30.51, 47.81), place('Baghdad', 33.32, 44.37), place('Sanaa', 15.35, 44.21, ['Sana‘a']),
  place('Tabuk', 28.38, 36.57), place('Qadian', 31.82, 75.38), place('Tel Dan', 33.25, 35.65), place('Jericho', 31.87, 35.44),
  place('Lachish', 31.56, 34.85), place('Thessalonica', 40.64, 22.94), place('Megiddo', 32.58, 35.18), place('Hazor', 33.02, 35.57),
  place('Chalcedon', 40.98, 29.03), place('Petra', 30.33, 35.44), place('Marib', 15.42, 45.34), place('Aksum', 14.13, 38.72),
  place('Amritsar', 31.63, 74.87), place('Ludhiana', 30.9, 75.85), place('Nisibis', 37.07, 41.22), place('Hemis', 33.91, 77.7),
  place('Sivas', 39.75, 37.02), place('Kahramanmaraş', 37.58, 36.93), place('Dersim', 39.11, 39.55), place('Tehran', 35.69, 51.39),
  place('Qom', 34.64, 50.88), place('Mashhad', 36.3, 59.61), place('Latakia', 35.52, 35.79), place('Aleppo', 36.2, 37.16),
  place('Oxyrhynchus', 28.54, 30.66), place('Akhmim', 26.56, 31.75), place('Hippo', 36.88, 7.75), place('Trent', 46.07, 11.12),
  place('Masada', 31.32, 35.35), place('Leipzig', 51.34, 12.37), place('Jamnia', 31.87, 34.74), place('Florence', 43.77, 11.25),
  place('Lyon', 45.76, 4.84), place('Vienna', 48.21, 16.37), place('Rhossus', 36.42, 35.89),
  place('Homs', 34.73, 36.72), place('Amman', 31.95, 35.93), place('Nag Hammadi', 26.05, 32.24), place('Tashkent', 41.3, 69.24),
  place('Mar Saba', 31.7, 35.33), place('Amsterdam', 52.37, 4.89), place('Machaerus', 31.57, 35.62), place('Thebes', 25.7, 32.65),
  place('Birmingham', 52.49, -1.85), place('Samaria', 32.28, 35.2), place('Cana', 32.75, 35.34), place('Gadara', 32.65, 35.68),
  place('Ta’if', 21.27, 40.42), place('Bethel', 31.93, 35.24), place('Siffin', 35.95, 39.01), place('Grozny', 43.31, 45.71),
  place('Deoband', 29.72, 77.67), place('Bareilly', 28.46, 79.4), place('Tripoli', 34.44, 35.83), place('Kusinara', 26.74, 83.92),
  place('Detroit', 42.33, -83.05), place('Sandersville', 32.98, -82.81), place('Chicago', 41.88, -87.62), place('New York', 40.71, -74.01),
  place('Washington', 38.9, -77.04), place('Cyrene', 32.81, 21.87), place('Hittin', 32.8, 35.46), place('Mount Carmel', 32.72, 35.04),
  place('Mount Hermon', 33.42, 35.86), place('Berlin', 52.52, 13.4), place('Pittsburgh', 40.44, -80.0), place('Columbus', 39.96, -83.0),
  place('Warwick', 41.26, -74.36), place('Berea', 40.52, 22.2), place('Nauvoo', 40.55, -91.38), place('Carthage, Illinois', 40.42, -91.13, ['Carthage']),
  place('Hawn’s Mill', 39.67, -93.84), place('Boston', 42.36, -71.06), place('Kirtland', 41.63, -81.36), place('Lystra', 37.59, 32.35),
  place('Agra', 27.18, 78.01), place('Pandharpur', 17.73, 75.3), place('Calcutta', 22.57, 88.36), place('Poona', 18.52, 73.85),
  place('Bombay', 19.05, 72.87),
];

/** Topic id to the names of the places on its map, roughly in the order the lesson meets them. */
export const MAPS: Record<string, string[]> = {
  'archaeology-and-the-bible': ['Tel Dan', 'Hazor', 'Megiddo', 'Jericho', 'Jerusalem', 'Lachish', 'Caesarea', 'Nazareth', 'Babylon', 'Nineveh', 'Corinth', 'Delphi', 'Thessalonica', 'Thebes'],
  'canons-compared': ['Jerusalem', 'Hippo', 'Carthage', 'Trent', 'Florence'],
  'old-testament-apocrypha': ['Jerusalem', 'Alexandria', 'Jamnia', 'Masada', 'Bethlehem', 'Rome', 'Hippo', 'Carthage', 'Florence', 'Trent', 'Leipzig'],
  'other-gospels': ['Nag Hammadi', 'Oxyrhynchus', 'Akhmim', 'Cairo', 'Alexandria', 'Antioch', 'Rhossus', 'Lyon', 'Nicaea', 'Jerusalem', 'Mar Saba'],
  'edges-of-the-canon': ['Rome', 'Corinth', 'Alexandria', 'Carthage', 'Hippo', 'Cairo', 'Vienna', 'Jerusalem', 'Nazareth', 'Amsterdam'],
  'islam-quran-readings': ['Mecca', 'Medina', 'Kufa', 'Basra', 'Damascus', 'Baghdad', 'Cairo', 'Istanbul'],
  'reliability-of-scripture': ['Jerusalem', 'Delphi', 'Rome'],
  'ancient-writers': ['Rome', 'Jerusalem', 'Caesarea', 'Alexandria', 'Corinth', 'Bethlehem', 'Nazareth', 'Machaerus'],
  'how-we-got-the-bible': ['Nicaea', 'Constantinople', 'Ephesus', 'Nag Hammadi'],
  'fulfilled-prophecy': ['Bethlehem', 'Nazareth', 'Jerusalem', 'Rome'],
  'islam-trinity': ['Nicaea', 'Antioch', 'Damascus'],
  'islam-outside-writers': ['Mecca', 'Medina', 'Damascus', 'Gaza', 'Edessa', 'Carthage'],
  'islam-archaeology': ['Petra', 'Mecca', 'Medina', 'Jerusalem', 'Marib', 'Edessa', 'Gadara', 'Ta’if'],
  'islam-quran-manuscripts': ['Sanaa', 'Cairo', 'Istanbul', 'Tashkent', 'Medina', 'Birmingham'],
  'islam-night-journey': ['Mecca', 'Jerusalem', 'Medina'],
  'islam-farthest-mosque': ['Mecca', 'Jerusalem', 'Medina', 'Bethel'],
  'islam-quran-challenge': ['Mecca', 'Badr', 'Jerusalem', 'Nineveh'],
  'islam-muhammad-warfare': ['Mecca', 'Medina', 'Badr', 'Tabuk', 'Constantinople', 'Jerusalem'],
  'islam-quran-history': ['Mecca', 'Medina', 'Najran', 'Babylon', 'Samarra', 'Samaria', 'Vienna'],
  'shia-overview': ['Medina', 'Ghadir Khumm', 'Kufa', 'Karbala', 'Najaf', 'Samarra', 'Qom', 'Mashhad'],
  'shia-imamate': ['Mecca', 'Medina', 'Ghadir Khumm', 'Kufa', 'Tabuk'],
  'shia-karbala-gospel': ['Mecca', 'Kufa', 'Karbala', 'Damascus'],
  'sunni-companions': ['Medina', 'Kufa', 'Basra', 'Karbala', 'Antioch', 'Jerusalem', 'Siffin'],
  'ahmadiyya-overview': ['Qadian', 'Ludhiana', 'Amritsar', 'Lahore'],
  'ahmadiyya-jesus-in-india': ['Jerusalem', 'Nisibis', 'Srinagar', 'Qadian', 'Hemis', 'Kusinara'],
  'alevis': ['Sivas', 'Kahramanmaraş', 'Dersim', 'Istanbul', 'Karbala', 'Berlin'],
  'alawites': ['Latakia', 'Aleppo', 'Homs', 'Damascus', 'Tripoli', 'Jerusalem'],
  'druze-overview': ['Cairo', 'Hittin', 'Mount Carmel', 'Mount Hermon'],
  'noi-answering': ['Aksum', 'Alexandria', 'Carthage', 'Antioch', 'Corinth', 'Gaza', 'Jerusalem', 'Cyrene'],
  'identity-of-jesus': ['Nicaea', 'Alexandria', 'Jerusalem', 'Rome'],
  'resurrection': ['Jerusalem', 'Athens', 'Rome'],
  'islam-dilemma': ['Nicaea', 'Medina', 'Mecca', 'Jerusalem'],
  'islam-misunderstands-christianity': ['Ephesus', 'Najran', 'Mecca'],
  'islam-crucifixion': ['Jerusalem', 'Medina', 'Srinagar'],
  'islam-quran-sources': ['Cana', 'Bethlehem', 'Nazareth', 'Ephesus', 'Nicaea', 'Amsterdam', 'Mecca', 'Medina'],
  'islam-muhammad-in-bible': ['Jerusalem', 'Mecca', 'Medina'],
  'sunni-salafi-sufi': ['Cairo', 'Damascus', 'Medina', 'Mecca', 'Grozny', 'Deoband', 'Bareilly', 'Tripoli'],
  'shia-sources': ['Tehran', 'Najaf', 'Khaybar', 'Medina', 'Ghadir Khumm', 'Jerusalem'],
  'quranist-overview': ['Cairo', 'Lahore', 'Mecca'],
  'quranist-answering': ['Mecca', 'Medina', 'Jerusalem'],
  'noi-overview': ['Detroit', 'Sandersville', 'Chicago', 'New York', 'Washington'],
  'jw-understanding': ['Pittsburgh', 'Columbus', 'Warwick'],
  'jw-governing-body': ['Berea', 'Thessalonica', 'Jerusalem', 'Babylon'],
  'jw-trinity-spirit': ['Antioch', 'Ephesus', 'Rome', 'Nicaea', 'Athens', 'Corinth'],
  'lds-understanding': ['Nauvoo', 'Carthage, Illinois', 'Hawn’s Mill', 'Boston'],
  'lds-first-vision': ['Damascus', 'Ephesus', 'Nineveh'],
  'lds-book-of-mormon': ['Jerusalem', 'Caesarea', 'Berea'],
  'lds-abraham': ['Kirtland', 'Chicago', 'New York'],
  'hin-jesus': ['Hemis', 'Jerusalem', 'Lystra', 'Agra'],
  'hin-sharing': ['Pandharpur', 'Calcutta', 'Poona', 'Bombay'],
};

/** A line drawn between two places where the lesson itself tells of a journey. */
export const ROUTES: Record<string, { from: string; to: string; label: string }> = {
  'islam-night-journey': { from: 'Mecca', to: 'Jerusalem', label: 'The journey as the story tells it' },
};

export const placeNamed = (name: string): Place | undefined => PLACES.find((p) => p.name === name);

/**
 * Lessons that name places in passing and are not told by where things happened. The lesson shows no map, and the game
 * asks about its places only by what happened there.
 */
export const GAME_ONLY: string[] = [
  'identity-of-jesus', 'resurrection', 'islam-dilemma', 'islam-misunderstands-christianity', 'islam-crucifixion', 'islam-muhammad-in-bible',
  'shia-sources', 'quranist-answering', 'jw-governing-body', 'jw-trinity-spirit', 'lds-first-vision', 'lds-book-of-mormon', 'hin-jesus',
];

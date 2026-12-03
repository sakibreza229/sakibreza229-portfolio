export type MediaType = 'anime' | 'book' | 'movie' | 'drama' | 'game' | 'song'
export type MediaState = 'done' | 'doing' | 'todo'

export interface MediaRecord {
  name: string
  creator?: string
  state?: MediaState
  date?: string
  note?: string
  lang?: string
}

export const anime: MediaRecord[] = [
  {
    name: 'Jujutsu Kaisen',
    creator: 'MAPPA',
  },
  {
    name: 'Demon Slayer: Kimetsu no Yaiba',
    creator: 'ufotable',
  },
  {
    name: 'Dr. STONE',
    creator: 'Boichi',
  },
  {
    name: 'One-Punch Man',
    creator: 'ONE',
  },
  {
    name: 'Battle Through the Heavens (Donghua)',
    creator: 'Motion Magic',
  },
  {
    name: 'Cautious Hero: The Hero Is Overpowered but Overly Cautious',
    creator: 'White Fox',
  },
  {
    name: 'Kaizer: The One Above Heaven',
  },
  {
    name: 'Classroom of the Elite',
    creator: 'Lerche',
    note: 'Ayanokoji',
  },
  {
    name: 'Steins;Gate',
    creator: 'White Fox',
  },
]

export const book: MediaRecord[] = [
  {
    name: 'The Linux Programming Interface',
    creator: 'Michael Kerrisk',
  },
]

export const movie: MediaRecord[] = [
  {
    name: 'Interstellar',
    creator: 'Christopher Nolan',
  },
]

export const drama: MediaRecord[] = []

export const game: MediaRecord[] = [
  {
    name: 'Minecraft',
    creator: 'Mojang Studios',
  },
  {
    name: 'Clash of Clans',
    creator: 'Supercell',
  },
  {
    name: 'Call of Duty',
    creator: 'Activision',
  },
  {
    name: 'Genshin Impact',
    creator: 'HoYoverse',
  },
  {
    name: 'Geometry Dash',
    creator: 'RobTop Games',
  },
  {
    name: 'Grand Theft Auto V',
    creator: 'Rockstar Games',
  },
  {
    name: 'Grand Theft Auto VI',
    creator: 'Rockstar Games',
    note: 'Upcoming',
  },
  {
    name: 'Relic Run',
    creator: 'Square Enix',
  },
]

export const song: MediaRecord[] = []

export const media: Record<MediaType, MediaRecord[]> = {
  anime,
  book,
  movie,
  drama,
  game,
  song,
}

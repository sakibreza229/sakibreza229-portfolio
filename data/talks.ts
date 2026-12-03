export interface Presentation {
  date: string
  location: string
  conference: string
  conferenceUrl: string
  recording?: string
  transcript?: string
  slides?: string
  spa?: string
  lang?: string
}

export interface Talk {
  title: string
  series?: string
  description: string
  lang?: string
  presentations: Presentation[]
}

export const talks: Talk[] = [
  {
    title: 'Sample Talk Title',
    description: 'A short description of your talk will appear here.',
    presentations: [
      {
        date: '2026-01-15',
        location: 'Online',
        conference: 'Sample Conference',
        conferenceUrl: 'https://sakibreza.me/talks',
      },
    ],
  },
]

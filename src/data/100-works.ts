export interface WorkInfo {
  name: string
  date: string
  draft?: boolean
}

export const info: WorkInfo[] = [
  {
    name: 'Template',
    date: '2026/12/03',
    draft: false,
  },
]

export const works = info.map((item, idx) => {
  return {
    ...item,
    no: `${idx + 1}`.padStart(3, '0'),
  }
})

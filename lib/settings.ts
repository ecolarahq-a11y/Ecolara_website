import { q } from './sanity'

/*
 * Site-wide numbers and contact details.
 * Source of truth: Ecolara Panel > Site settings. These defaults are used until that page is filled in,
 * and for any single field left empty.
 */
export type Settings = {
  studentsReached: string
  schoolsEngaged: string
  firstWorkshop: string
  partnersCount: string
  email: string
  phone: string
  location: string
  instagram?: string
  linkedin?: string
  x?: string
  tiktok?: string
}

export const defaultSettings: Settings = {
  studentsReached: '500+',
  schoolsEngaged: '3',
  firstWorkshop: '2026',
  partnersCount: '1',
  email: 'hello@ecolara.online',
  phone: '+234 708 240 2238',
  location: 'Osogbo, Osun State',
}

export async function getSettings(): Promise<Settings> {
  const s = await q(`*[_type=="siteSettings"][0]`, {}, null)
  if (!s) return defaultSettings
  const merged: any = { ...defaultSettings }
  for (const k of Object.keys(s)) if (s[k] !== null && s[k] !== '' && !k.startsWith('_')) merged[k] = s[k]
  return merged
}

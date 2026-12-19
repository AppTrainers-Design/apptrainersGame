import { gameOrder, type GameId } from './games'
import ar from '@/i18n/ar'
import en from '@/i18n/en'

/*
 * Game search over the Arabic and English names. Arabic is folded before comparing
 * (diacritics and tatweel dropped, أ/إ/آ → ا, ة → ه, ى → ي) so «العاب» finds «ألعاب لالا».
 */
export function fold(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[ً-ٰٟـ̀-ͯ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim()
}

const index = gameOrder.map((id) => ({ id, text: fold(`${ar.game[id].name} ${en.game[id].name}`) }))

export function searchGames(query: string): GameId[] {
  const q = fold(query)
  if (!q) return []
  return index.filter((entry) => entry.text.includes(q)).map((entry) => entry.id)
}

import { createContext, useContext } from 'react'

export type Language = 'pt' | 'en'
export const LanguageContext = createContext<Language>('pt')

export function useText() {
  const language = useContext(LanguageContext)
  return (pt: string, en: string) => (language === 'pt' ? pt : en)
}

export function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* Navegação sem armazenamento */
  }
}

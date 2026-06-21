// /composables/useBookLookup.js
import { useUserPrefsStore } from '~/stores/userPrefs'

export function useBookLookup() {
  const prefs = useUserPrefsStore()

  async function lookupBooks(term) {

    switch (prefs.api1) {
      case 'google':
        return fetchGoogleBooks(term)
      case 'openlibrary':
        return fetchOpenLibrary(term)
      case 'hardcover':
        return fetchHardcover(term)
      // ...add more as needed
      default:
        return []
    }
  }
  return { lookupBooks } 
}

async function fetchGoogleBooks(term) {
  const apiKey = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY
  const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(term)}&key=${apiKey}&maxResults=20`

  const res = await fetch(url)
  const data = await res.json()
  if (!data.items) return []

  const books = data.items.map(item => ({
    id: item.id,
    title: item.volumeInfo.title,
    author: (item.volumeInfo.authors && item.volumeInfo.authors.join(', ')) || 'Unknown',
    description: item.volumeInfo.description || 'No Description Available',
    coverURL: item.volumeInfo.imageLinks?.thumbnail || '⛔️'
  }))
  console.log(`Parsed Books: ${books}`)
  console.table(books)
  return books
}

async function fetchOpenLibrary(term) {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(term)}&limit=20`
  const res = await fetch(url)
  const data = await res.json()
  if (!data.docs) return []

  return data.docs.map(item => ({
    id: item.key || item.cover_edition_key || Math.random().toString(36).slice(2),
    title: item.title || 'Untitiled',
    author: Array.isArray(item.author_name) ? item.author_name.join(', ') : (item.author_name || 'Unknown'),
    description: item.first_sentence ? (
      typeof item.first_sentence === 'string'
      ? item.first_sentence
      : (item.first_sentence[0] || '')
    ) : (item.subtitle || 'No description available.'),
    coverUrl: item.cover_i
    ? `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`
    : ''
  }))
}

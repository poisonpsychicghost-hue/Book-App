// /composables/useGoogleAuth.js

import { useUserPrefsStore } from '~/stores/userPrefs.js'
// Optionally, import a persistence utility if you want to load/save user data

const SDK_TIMEOUT_MS = 10000

function parseJwt(token) {
  if (!token) return {}
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      window.atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(jsonPayload)
  } catch {
    return {}
  }
}

export function waitForGoogleSDK() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) {
      resolve()
      return
    }
    const start = Date.now()
    const interval = setInterval(() => {
      if (window.google?.accounts?.id) {
        clearInterval(interval)
        resolve()
      } else if (Date.now() - start >= SDK_TIMEOUT_MS) {
        clearInterval(interval)
        reject(new Error('Google SDK failed to load within the timeout period.'))
      }
    }, 100)
  })
}

export function initGoogleAuth(buttonEl) {
  window.google.accounts.id.initialize({
    client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
    callback: (response) => handleGoogleCallback(response),
    ux_mode: 'popup'
  })

  window.google.accounts.id.renderButton(buttonEl, {
    theme: 'outline',
    size: 'large'
  })
}

function handleGoogleCallback(response) {
  if (!response.credential) return
  console.log('Credential:', response.credential)
  const profile = parseJwt(response.credential)
  if (!profile.sub) return

  const store = useUserPrefsStore()
  store.setProfile({
    sub: profile.sub,
    name: profile.name || '',
    email: profile.email || ''
  })

  // Optionally: load persisted user data here
}

export function logoutGoogle() {
  const store = useUserPrefsStore()
  if (window.google?.accounts?.id) {
    window.google.accounts.id.disableAutoSelect()
  }
  store.googleSub = ''
  store.userName = ''
  store.userEmail = ''
  store.isLoggedIn = false
}
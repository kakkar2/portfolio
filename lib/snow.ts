const STORAGE_KEY = 'lalit:snow-enabled'
const SNOW_EVENT = 'lalit:snow-change'

/**
 * Subscribe to snow enabled state changes across tabs and components.
 */
export function subscribeSnow(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {}

  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback()
  }

  window.addEventListener(SNOW_EVENT, callback)
  window.addEventListener('storage', onStorage)

  return () => {
    window.removeEventListener(SNOW_EVENT, callback)
    window.removeEventListener('storage', onStorage)
  }
}

/**
 * Read the persisted snow preference (defaults to enabled).
 */
export function getSnowSnapshot(): boolean {
  if (typeof window === 'undefined') return true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw === null ? true : raw === 'true'
  } catch {
    return true
  }
}

/**
 * Server snapshot for SSR hydration consistency.
 */
export function getSnowServerSnapshot(): boolean {
  return true
}

/**
 * Toggle or explicitly set the snow effect preference.
 */
export function setSnowEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, String(enabled))
  } catch {
    // Ignore storage quota / privacy mode errors
  }
  window.dispatchEvent(new Event(SNOW_EVENT))
}

/* The gallery's own full screen (its button, F) puts the whole page in full screen, not the gallery's
   element. Menus, dialogs and toasts live on the page's body: with the gallery's element in full
   screen they stayed behind it, unseen, while still taking the keys (a right-click, ? or Shift+K
   seemed to freeze the gallery, and Undo toasts were never seen). The page also goes to full screen
   for the app's own reason (Settings › Browsing, services/appFullscreen): this tells the two apart. */

let owned = false

/** The page is in full screen for the gallery. */
export function galleryFullscreen(): boolean {
  return owned && typeof document !== 'undefined' && document.fullscreenElement === document.documentElement
}

export async function enterGalleryFullscreen(): Promise<void> {
  if (document.fullscreenElement || !document.fullscreenEnabled) return
  owned = true
  try {
    await document.documentElement.requestFullscreen({ navigationUI: 'hide' })
  } catch {
    owned = false
  }
}

export function exitGalleryFullscreen(): void {
  if (galleryFullscreen()) document.exitFullscreen().catch(() => {})
}

if (typeof document !== 'undefined') {
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) owned = false
  })
}

/* Start-up with encryption on: the store is locked (stores/persist). Another tab of the app that is
   unlocked hands its keys over at once; otherwise the lock screen (components/LockScreen) is shown
   alone in #app, and the app itself starts once it has opened the store. */
import { createApp } from 'vue'
import LockScreen from './components/LockScreen.vue'
import { unlockStorage } from './stores/persist'
import { keysFromOtherTab } from './services/lock'

export async function unlockFirst(): Promise<void> {
  const keys = await keysFromOtherTab()
  if (keys) {
    await unlockStorage(keys)
    return
  }
  const el = document.getElementById('app')
  if (!el) return
  // The page the app was on stays out of the address bar while locked (it showed the last search),
  // and comes back once unlocked. (The router has read it already: it opens there.)
  const page = location.hash
  const bare = location.pathname + location.search
  if (page && page !== '#/') history.replaceState(history.state, '', bare + '#/')
  // The router's scroll positions, kept in the tab's session storage, are named by the pages they are
  // for (searches included): gone while locked. The router holds them in memory and writes them back
  // once the app runs again.
  try {
    sessionStorage.removeItem('vue-router:scroll')
  } catch {
    /* no session storage */
  }
  document.documentElement.classList.add('app-on', 'is-locked')
  await new Promise<void>((resolve) => {
    const screen = createApp(LockScreen, {
      onUnlocked: () => {
        if (page && page !== '#/') history.replaceState(history.state, '', bare + page)
        screen.unmount()
        document.documentElement.classList.remove('is-locked')
        resolve()
      },
    })
    screen.mount(el)
  })
}

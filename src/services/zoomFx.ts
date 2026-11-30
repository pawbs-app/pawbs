/* The zoom into a picture: a thumbnail grows into the viewer's picture when a post opens and the
   picture shrinks back into it when it closes, cross-fading inside a tracking frame. Only on a big
   enough screen (see bigScreen), with the interface effects on, without reduced motion, and when
   both ends are on screen; otherwise the change just happens. Made in one of two ways:
   - a view transition, the browser's own morph between two states of the page (styles/fx.css:
     ::view-transition-*(rv-zoom)); the page takes no input while it runs (half a second);
   - in Firefox, the same look from transforms and opacities alone (see ownZoom). */

const NAME = 'rv-zoom'
const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)'

type ViewTransition = { ready: Promise<void>; finished: Promise<void> }
type WithTransitions = Document & { startViewTransition?: (update: () => Promise<void>) => ViewTransition }
type Change = () => unknown
type Find = () => Element | null | undefined

export function effectsOn(): boolean {
  return document.documentElement.dataset.fx !== 'off' && !matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** The effects' speed (styles/fx.css: --fx-speed, 1 unless raised to look at them). */
const speed = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fx-speed')) || 1

function onScreen(el: Element | null | undefined): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false
  const r = el.getBoundingClientRect()
  return r.width > 4 && r.height > 4 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth
}

async function waitFor(find: Find, ms: number): Promise<HTMLElement | null> {
  const t0 = performance.now()
  for (;;) {
    const el = find()
    if (onScreen(el)) return el
    if (performance.now() - t0 > ms) return null
    // Timers, not animation frames: the browser holds its rendering (frames included) while a
    // view transition waits for the page to change.
    await new Promise((r) => setTimeout(r, 16))
  }
}

/** Resolves once the animations have ended, or after `ms` (a window in the background draws no
    frames: the zoom must still end). */
function ended(moves: Animation[], ms: number): Promise<void> {
  return new Promise((resolve) => {
    const t = window.setTimeout(resolve, ms)
    const done = () => {
      window.clearTimeout(t)
      resolve()
    }
    void Promise.all(moves.map((m) => m.finished)).then(done, done)
  })
}

/* ---------- the browser's morph ---------- */

/* The transition's animations wait until its first frame has been drawn. That frame is the slow one
   (both states of the page are drawn afresh for it), and the zoom covers most of its way in its
   first tenth of a second: with its clock already running, the picture jumped there in one step and
   only its last part moved. Two frames: the first request is answered before the frame the
   transition starts in is drawn, the second one after it. */
function startOnceDrawn(t: ViewTransition) {
  t.ready.then(
    () => {
      const held = document.getAnimations().filter((a) => (a.effect as KeyframeEffect | null)?.pseudoElement?.startsWith('::view-transition'))
      for (const a of held) a.pause()
      let started = false
      const start = () => {
        if (started) return
        started = true
        for (const a of held) if (a.playState === 'paused') a.play()
      }
      requestAnimationFrame(() => requestAnimationFrame(start))
      // (No frames, in a window that went to the background: the transition must still end.)
      setTimeout(start, 300)
    },
    () => {
      /* skipped: nothing to hold */
    },
  )
}

async function transition(start: (update: () => Promise<void>) => ViewTransition, from: HTMLElement, change: Change, to: Find, wait: number) {
  from.style.viewTransitionName = NAME
  let target: HTMLElement | null = null
  try {
    const t = start(async () => {
      from.style.viewTransitionName = ''
      await change()
      target = await waitFor(to, wait)
      if (target) target.style.viewTransitionName = NAME
    })
    startOnceDrawn(t)
    await t.finished
  } finally {
    from.style.viewTransitionName = ''
    if (target) (target as HTMLElement).style.viewTransitionName = ''
  }
}

/* ---------- the zoom made here ---------- */

/* Firefox (Gecko, not "like Gecko") animates a view transition on its main thread, both pictures of
   the page drawn again at every frame: the zoom came in uneven steps as soon as the page or the
   graphics card had anything else to do (a large window, a picture arriving, a game running). There
   the zoom is made of transforms and opacities, which the compositor animates on its own: opening,
   the viewer's picture itself grows out of the thumbnail's place while the viewer fades in around it
   (styles/fx.css: html.is-zooming); closing, a copy of the picture shrinks into the thumbnail over
   the page that has come back. The page keeps taking input meanwhile. */
const ownZoom = () => /\bGecko\/\d/.test(navigator.userAgent)

/** The transform that draws a box laid out at `box` over `at`. */
const over = (box: DOMRect, at: DOMRect) =>
  `translate(${at.left + at.width / 2 - box.left - box.width / 2}px, ${at.top + at.height / 2 - box.top - box.height / 2}px) scale(${at.width / box.width}, ${at.height / box.height})`

/* The tracking frame: four hairlines around the picture as it travels, drawing away from it (by 8px
   at the end) and fading. Each is stretched along its length only, so it stays one pixel thick. */
function track(a: DOMRect, b: DOMRect, k: number): Animation[] {
  const layer = document.createElement('div')
  layer.className = 'fx-track'
  layer.setAttribute('aria-hidden', 'true')
  document.body.append(layer)
  const end = new DOMRect(b.left - 8, b.top - 8, b.width + 16, b.height + 16)
  const line = (at: (r: DOMRect) => string) => {
    const el = document.createElement('i')
    layer.append(el)
    return el.animate([{ transform: at(a) }, { transform: at(end) }], { duration: 400 * k, easing: EASE, fill: 'both' })
  }
  const moves = [
    line((r) => `translate(${r.left}px, ${r.top}px) scaleX(${r.width})`),
    line((r) => `translate(${r.left}px, ${r.bottom - 1}px) scaleX(${r.width})`),
    line((r) => `translate(${r.left}px, ${r.top}px) scaleY(${r.height})`),
    line((r) => `translate(${r.right - 1}px, ${r.top}px) scaleY(${r.height})`),
  ]
  const fade = layer.animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: 550 * k, easing: 'ease-out', fill: 'forwards' })
  void ended([fade], 800 * k).then(() => layer.remove())
  return [...moves, fade]
}

/** Opening: `from` is the thumbnail's picture, `to` finds the viewer's. */
async function zoomIn(from: HTMLElement, change: Change, to: Find, wait: number) {
  const root = document.documentElement
  const a = from.getBoundingClientRect()
  const k = speed()
  // (styles/fx.css) The viewer's backdrop and controls fade in; its picture stays out until placed.
  root.classList.add('is-zooming', 'is-zoom-wait')
  try {
    await change()
    const target = await waitFor(to, wait)
    let moves: Animation[] = []
    if (target) {
      const b = target.getBoundingClientRect()
      from.style.visibility = 'hidden'
      moves = [target.animate([{ transform: over(b, a) }, { transform: 'none' }], { duration: 400 * k, easing: EASE }), ...track(a, b, k)]
    }
    root.classList.remove('is-zoom-wait')
    await ended(moves, 700 * k)
  } finally {
    root.classList.remove('is-zooming', 'is-zoom-wait')
    from.style.visibility = ''
  }
}

/** A copy of the viewer's picture as it shows (its file, its preview while that loads, a video's
    frame), to move once the viewer is gone. */
function pictureOf(media: HTMLElement): HTMLElement | null {
  const img = media.querySelector<HTMLImageElement>('img.main.ready') ?? media.querySelector<HTMLImageElement>('img.ph')
  if (img?.complete && img.naturalWidth) {
    const copy = new Image()
    copy.decoding = 'sync'
    copy.alt = ''
    copy.draggable = false
    copy.src = img.currentSrc || img.src
    return copy
  }
  const video = media.querySelector('video')
  if (video && video.readyState >= 2 && video.videoWidth) {
    const frame = document.createElement('canvas')
    const s = Math.min(1, 1280 / video.videoWidth)
    frame.width = Math.round(video.videoWidth * s)
    frame.height = Math.round(video.videoHeight * s)
    try {
      frame.getContext('2d')?.drawImage(video, 0, 0, frame.width, frame.height)
    } catch {
      return null
    }
    return frame
  }
  return null
}

/** Closing: `from` is the viewer's picture, `to` finds the thumbnail's once the viewer is gone. */
async function zoomOut(from: HTMLElement, change: Change, to: Find, wait: number) {
  const copy = pictureOf(from)
  if (!copy) {
    await change()
    return
  }
  const a = from.getBoundingClientRect()
  const k = speed()
  // Over everything: the viewer's backdrop, which fades from the page that comes back, and the copy.
  const layer = document.createElement('div')
  layer.className = 'fx-zoom'
  layer.setAttribute('aria-hidden', 'true')
  const shade = document.createElement('div')
  shade.className = 'fx-zoom-shade'
  copy.className = 'fx-zoom-pic'
  Object.assign(copy.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` })
  layer.append(shade, copy)
  try {
    // (The file is in memory, the viewer shows it: ready at once, or the copy would blink in.)
    if (copy instanceof HTMLImageElement) await Promise.race([copy.decode().catch(() => {}), new Promise((r) => setTimeout(r, 80))])
    document.body.append(layer)
    await change()
    const target = await waitFor(to, wait)
    const moves = [shade.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 * k, easing: 'ease-out', fill: 'forwards' })]
    if (target) {
      const b = target.getBoundingClientRect()
      moves.push(
        copy.animate([{ transform: 'none' }, { transform: over(a, b) }], { duration: 400 * k, easing: EASE, fill: 'forwards' }),
        copy.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 * k, easing: 'ease-in', fill: 'forwards' }),
        ...track(a, b, k),
      )
    } else {
      // No thumbnail to go back to (scrolled away, another page): the picture fades where it is.
      moves.push(copy.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150 * k, easing: 'ease-in', fill: 'forwards' }))
    }
    await ended(moves, 700 * k)
  } finally {
    layer.remove()
  }
}

let running = false

/* Only on a screen big enough for it: wider than the phone's layout and taller than a phone turned
   sideways (tablets, computers). On a phone the picture just appears, its frame still locking on:
   there the zoom fought the phone's bars coming and going as the picture opened (full screen
   returning with the press, the browser's toolbar), and Firefox showed it doubled and jumpy. */
const bigScreen = () => matchMedia('(min-width: 641px) and (min-height: 501px)').matches

/** Runs `change` (which updates the page), morphing `from` into what `to` finds afterwards (waiting
    up to `wait` ms for it to be laid out; under a view transition the page is frozen meanwhile). */
export async function morph(from: Element | null | undefined, change: Change, to: Find, wait = 500): Promise<void> {
  const doc = document as WithTransitions
  const own = ownZoom()
  if (running || !bigScreen() || !effectsOn() || (!own && !doc.startViewTransition) || !onScreen(from)) {
    await change()
    return
  }
  running = true
  // No gestures meanwhile (styles/fx.css): a pinch would zoom the page instead of the picture.
  document.documentElement.classList.add('is-morphing')
  try {
    if (!own) await transition((update) => doc.startViewTransition!(update), from, change, to, wait)
    else if (from.closest('.viewer')) await zoomOut(from, change, to, wait)
    else await zoomIn(from, change, to, wait)
  } catch {
    /* a transition the browser skipped: the change itself has run */
  } finally {
    document.documentElement.classList.remove('is-morphing')
    running = false
  }
}

/** A post's thumbnail picture in the grid behind (if it is drawn). */
export const thumbPicture = (id: number) => document.querySelector(`.thumb[data-id="${id}"] img`)
/** The viewer's picture (or video) on screen. */
export const viewerPicture = () => document.querySelector('.viewer .media.cur')

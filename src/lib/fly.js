// A copy of the product photo flies from the button to the bag icon.
export function flyToBag(button) {
  if (button.closest('dialog') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const source = button.closest('[data-product]')?.querySelector('img')
  const bag = document.querySelector('[data-bag]')
  if (!source || !bag) return

  const from = button.getBoundingClientRect()
  const to = bag.getBoundingClientRect()
  const size = 84
  const ghost = source.cloneNode()
  ghost.removeAttribute('srcset')
  ghost.removeAttribute('class')
  ghost.src = source.currentSrc || source.src
  ghost.className = 'ghost'
  ghost.style.left = `${from.left + from.width / 2 - size / 2}px`
  ghost.style.top = `${from.top + from.height / 2 - size / 2}px`
  document.body.append(ghost)

  const x = to.left - from.left - from.width / 2 + to.width / 2
  const y = to.top - from.top - from.height / 2 + to.height / 2
  ghost.animate(
    [
      { transform: 'translate(0, 0) scale(1) rotate(0)' },
      { transform: `translate(${x * 0.5}px, ${y * 0.5 - 90}px) scale(0.8) rotate(160deg)`, offset: 0.5 },
      { transform: `translate(${x}px, ${y}px) scale(0.2) rotate(320deg)`, opacity: 0.4 },
    ],
    { duration: 750, easing: 'cubic-bezier(0.4, 0, 0.3, 1)' },
  ).finished.finally(() => ghost.remove())
}

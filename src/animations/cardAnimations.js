// Pure motion maths for the pricing orbit.
// Nothing here touches the page, so every pose depends only on its inputs and reverses exactly.

export const clamp01 = (n) => Math.min(Math.max(n, 0), 1)
export const smooth = (n) => { const t = clamp01(n); return t * t * (3 - 2 * t) }
export const wrap = (n, size) => ((n % size) + size) % size

/**
 * Pose of one card on a circular orbit.
 * @param index    card number
 * @param position which card is at the front; fractions are in between two cards
 * @param count    number of cards on the orbit
 * @param radius   { x, z } size of the orbit in pixels
 * @param solo     true on small screens, where only the front card is shown
 */
export function orbitPose(index, position, count, radius, solo) {
  const turn = wrap(index - position + count / 2, count) - count / 2 // shortest way round, in cards
  const angle = (turn / count) * Math.PI * 2
  const front = (Math.cos(angle) + 1) / 2 // 1 at the front, 0 at the back
  return {
    x: Math.sin(angle) * radius.x,
    z: (Math.cos(angle) - 1) * radius.z,
    rotationY: -Math.sin(angle) * (solo ? 40 : 20),
    opacity: solo ? smooth((front - 0.35) / 0.6) : 0.35 + 0.65 * smooth(front / 0.25),
    zIndex: Math.round(front * 100),
  }
}

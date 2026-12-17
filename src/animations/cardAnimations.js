// Pure motion maths for the pricing orbit and the floating pictures.
// Nothing here touches the page, so every pose depends only on its inputs and reverses exactly.

export const clamp01 = (n) => Math.min(Math.max(n, 0), 1)
export const smooth = (n) => { const t = clamp01(n); return t * t * (3 - 2 * t) }
const easeOut = (n) => 1 - (1 - clamp01(n)) ** 3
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

/**
 * Pose of one picture drifting around the headline.
 * Positions are measured from the centre of the screen in percent of its width (x) and height (y).
 */
export function floatPose(item, progress, width, height) {
  const t = clamp01((progress - item.start) / (item.end - item.start))
  const enter = easeOut(t / 0.4)
  const leave = smooth((t - 0.76) / 0.24)
  const [fromX, fromY] = item.from
  return {
    x: ((item.x + fromX * (1 - enter)) / 100) * width,
    y: ((item.y + fromY * (1 - enter) + item.drift * (0.5 - t) - leave * 12) / 100) * height,
    z: item.z - 420 * (1 - enter) - 160 * leave,
    rotation: item.tilt * (1.6 - t * 1.6) + item.tilt * 0.3,
    rotationY: -Math.sign(item.x) * (16 + 34 * (1 - enter)),
    rotationX: (1 - enter) * 24 * Math.sign(item.y),
    opacity: smooth(t / 0.2) * (1 - leave),
  }
}

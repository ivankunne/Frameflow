/** Camera opening of the 3D stream, shared with the page so both agree on sizes. */
export const FOV = 35
export const CARD_HEIGHT = 1.55
/** The frame that grows into the first project, and its proportions. */
export const LANDING_FRAME = 'bara-hjem'
const ASPECT = 1800 / 986

/**
 * Where the first project's frame ends up when the stream has unrolled: centred,
 * this large on screen, with the camera at this distance.
 */
export function landing(width: number, height: number) {
  const w = width < height ? width * 0.92 : Math.min(width * 0.66, height * 0.64 * ASPECT)
  const h = w / ASPECT
  const camera = (CARD_HEIGHT * height) / (2 * Math.tan((FOV * Math.PI) / 360) * h)
  return { w, h, camera, radius: h * 0.05 }
}

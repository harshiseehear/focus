/**
 * Orbiter — small filled circle that travels along the circumference
 * of the large circle, driven by the circle's blur value.
 */

export function drawOrbiter(ctx, circle) {
  const cb = circle.blur
  const cVal = (cb.current - cb.min) / (cb.max - cb.min)
  const orbitAngle = cVal * Math.PI * 2 - Math.PI / 2
  const orbitR = 6
  const ox = circle.x + Math.cos(orbitAngle) * circle.radius
  const oy = circle.y + Math.sin(orbitAngle) * circle.radius

  ctx.save()
  if (cb.current > 0.1) {
    const off = 10000
    ctx.shadowBlur = cb.current
    ctx.shadowColor = '#888888'
    ctx.shadowOffsetX = off
    ctx.shadowOffsetY = 0
    ctx.translate(-off, 0)
  }
  ctx.beginPath()
  ctx.arc(ox, oy, orbitR, 0, Math.PI * 2)
  ctx.fillStyle = '#888888'
  ctx.fill()
  ctx.restore()
}

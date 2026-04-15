/**
 * Renderer — runs the animation loop, updating blur values per shape
 * and drawing each frame.
 *
 * Uses ctx.filter = 'blur(Npx)' for per-shape Gaussian blur.
 * Each shape's blur oscillates independently via a sine wave.
 */

import { drawBlurScale, drawBlurScaleBottom, drawBlurArc, drawTextBlurArc } from './indicators.js'
import { drawOrbiter } from './orbiter.js'

export function createRenderer(ctx, shapes, w, h, opts = {}) {
  let running = false
  let rafId = null
  let startTime = 0
  const showIndicators = opts.showIndicators ?? false
  const showOrbiter = opts.showOrbiter ?? false

  function updateBlur(shape, time) {
    const b = shape.blur
    const t = Math.sin(time * b.speed + b.offset) * 0.5 + 0.5
    b.current = b.min + (b.max - b.min) * t
  }

  function drawShape(shape) {
    ctx.save()
    ctx.globalAlpha = shape.opacity

    const blur = shape.blur.current
    const useBlur = blur > 0.1

    if (useBlur) {
      // Safari doesn't support ctx.filter — use shadowBlur offset trick.
      // Draw the shape off-screen; its shadow (which IS blurred) lands on-screen.
      const off = 10000
      ctx.shadowBlur = blur
      ctx.shadowOffsetX = off
      ctx.shadowOffsetY = 0
      ctx.translate(-off, 0)

      if (shape.type === 'circle') {
        ctx.beginPath()
        ctx.arc(shape.x, shape.y, shape.radius, 0, Math.PI * 2)
        ctx.shadowColor = shape.color
        ctx.strokeStyle = shape.color
        ctx.lineWidth = shape.lineWidth || 2
        ctx.stroke()
      } else if (shape.type === 'text') {
        ctx.font = `${shape.fontWeight} ${shape.fontSize}px ${shape.fontFamily}`
        ctx.shadowColor = shape.color
        ctx.fillStyle = shape.color
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(shape.text, shape.x, shape.y)
      }
    } else {
      if (shape.type === 'circle') {
        ctx.beginPath()
        ctx.arc(shape.x, shape.y, shape.radius, 0, Math.PI * 2)
        ctx.strokeStyle = shape.color
        ctx.lineWidth = shape.lineWidth || 2
        ctx.stroke()
      } else if (shape.type === 'text') {
        ctx.font = `${shape.fontWeight} ${shape.fontSize}px ${shape.fontFamily}`
        ctx.fillStyle = shape.color
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(shape.text, shape.x, shape.y)
      }
    }

    ctx.restore()
  }

  function frame(timestamp) {
    if (!running) return

    const time = (timestamp - startTime) / 1000

    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#f5f0e8'
    ctx.fillRect(0, 0, w, h)

    for (const shape of shapes) {
      updateBlur(shape, time)
      drawShape(shape)
    }

    const circle = shapes.find(s => s.type === 'circle')
    const textShape = shapes.find(s => s.type === 'text')

    if (showIndicators) {
      if (circle) drawBlurArc(ctx, circle)
      if (circle && textShape) drawTextBlurArc(ctx, circle, textShape)
    }

    if (showOrbiter && circle) {
      drawOrbiter(ctx, circle)
    }

    rafId = requestAnimationFrame(frame)
  }

  return {
    start() {
      if (running) return
      running = true
      startTime = performance.now()
      rafId = requestAnimationFrame(frame)
    },
    stop() {
      running = false
      if (rafId) cancelAnimationFrame(rafId)
    },
  }
}

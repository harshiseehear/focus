/**
 * Scene builder — defines all shapes and their animation parameters.
 * Each shape has: type, position, visual props, and blur animation config.
 */

/**
 * @param {number} w - canvas width
 * @param {number} h - canvas height
 * @returns {Array} shapes
 */
export function createScene(w, h) {
  const shapes = []

  // Single centered circle — stroke only, no fill
  shapes.push({
    type: 'circle',
    x: w / 2,
    y: h / 2,
    radius: Math.min(w, h) * 0.3,
    color: '#888888',
    lineWidth: 2,
    opacity: 1,
    blur: { min: 0, max: 28, speed: 0.35, offset: 0, current: 0 },
  })

  // Centered "focus" text — light weight style
  shapes.push({
    type: 'text',
    x: w / 2,
    y: h / 2,
    text: 'focus',
    fontSize: 80,
    fontWeight: 300,
    fontFamily: 'system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif',
    color: '#888888',
    opacity: 1,
    blur: { min: 0, max: 18, speed: 0.525, offset: Math.PI, current: 0 },
  })

  return shapes
}

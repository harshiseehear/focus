/**
 * Blur scale indicators — vertical line (circle blur), horizontal line (text blur),
 * arc gauge (circle blur), with triangle markers and potentiometer dials.
 */

/**
 * Arc indicator at the top-left of the circle — 15% of circumference.
 * Tick marks along the arc, triangle marker driven by circle blur.
 */
export function drawBlurArc(ctx, circle) {
  ctx.save()
  ctx.filter = 'none'
  ctx.globalAlpha = 0.5

  const b = circle.blur
  const t = (b.current - b.min) / (b.max - b.min)
  const color = '#F88379'

  // Arc geometry — 15% of full circumference
  const arcSpan = 0.15 * Math.PI * 2           // 0.3π radians ≈ 54°
  const centerAngle = -Math.PI * 3 / 4          // top-left (225° CCW from right)
  const startAngle = centerAngle - arcSpan / 2
  const endAngle = centerAngle + arcSpan / 2
  const arcR = circle.radius + 70               // offset outside the circle

  // Draw arc line
  ctx.beginPath()
  ctx.arc(circle.x, circle.y, arcR, startAngle, endAngle)
  ctx.strokeStyle = color
  ctx.lineWidth = 1.5
  ctx.stroke()

  // Tick marks — outward only (from arc outward, away from circle center)
  const tickCount = 5
  const tickInner = arcR
  const tickOuter = arcR + 10
  for (let i = 0; i <= tickCount; i++) {
    const frac = i / tickCount
    const angle = startAngle + arcSpan * frac
    const cosA = Math.cos(angle)
    const sinA = Math.sin(angle)

    ctx.beginPath()
    ctx.moveTo(circle.x + cosA * tickInner, circle.y + sinA * tickInner)
    ctx.lineTo(circle.x + cosA * tickOuter, circle.y + sinA * tickOuter)
    ctx.strokeStyle = color
    ctx.lineWidth = 1
    ctx.stroke()
  }

  // Triangle marker — outside the arc, pointing inward
  const markerAngle = startAngle + arcSpan * t
  const triSize = 8
  const tipR = arcR + 20
  const baseR = tipR + triSize * 1.4

  const tipX = circle.x + Math.cos(markerAngle) * tipR
  const tipY = circle.y + Math.sin(markerAngle) * tipR

  const perpX = -Math.sin(markerAngle) * triSize
  const perpY = Math.cos(markerAngle) * triSize
  const baseX = circle.x + Math.cos(markerAngle) * baseR
  const baseY = circle.y + Math.sin(markerAngle) * baseR

  ctx.beginPath()
  ctx.moveTo(tipX, tipY)
  ctx.lineTo(baseX + perpX, baseY + perpY)
  ctx.lineTo(baseX - perpX, baseY - perpY)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()

  ctx.restore()
}

/**
 * Smaller arc indicator at the bottom-left of the circle.
 * Driven by the text shape's blur value.
 */
export function drawTextBlurArc(ctx, circle, textShape) {
  ctx.save()
  ctx.filter = 'none'
  ctx.globalAlpha = 0.5

  const b = textShape.blur
  const t = (b.current - b.min) / (b.max - b.min)
  const color = '#C9CC3F'

  // Arc geometry — 5% of full circumference
  const arcSpan = 0.05 * Math.PI * 2           // 0.1π radians ≈ 18°
  const centerAngle = Math.PI / 4               // bottom-right (45° from right)
  const startAngle = centerAngle - arcSpan / 2
  const endAngle = centerAngle + arcSpan / 2
  const arcR = circle.radius + 70

  // Draw arc line
  ctx.beginPath()
  ctx.arc(circle.x, circle.y, arcR, startAngle, endAngle)
  ctx.strokeStyle = color
  ctx.lineWidth = 1.5
  ctx.stroke()

  // Tick marks — outward only
  const tickCount = 4
  const tickInner = arcR
  const tickOuter = arcR + 8
  for (let i = 0; i <= tickCount; i++) {
    const frac = i / tickCount
    const angle = startAngle + arcSpan * frac
    const cosA = Math.cos(angle)
    const sinA = Math.sin(angle)

    ctx.beginPath()
    ctx.moveTo(circle.x + cosA * tickInner, circle.y + sinA * tickInner)
    ctx.lineTo(circle.x + cosA * tickOuter, circle.y + sinA * tickOuter)
    ctx.strokeStyle = color
    ctx.lineWidth = 1
    ctx.stroke()
  }

  // Triangle marker — outside the arc, pointing inward
  const markerAngle = startAngle + arcSpan * t
  const triSize = 6
  const tipR = arcR + 16
  const baseR = tipR + triSize * 1.4

  const tipX = circle.x + Math.cos(markerAngle) * tipR
  const tipY = circle.y + Math.sin(markerAngle) * tipR

  const perpX = -Math.sin(markerAngle) * triSize
  const perpY = Math.cos(markerAngle) * triSize
  const baseX = circle.x + Math.cos(markerAngle) * baseR
  const baseY = circle.y + Math.sin(markerAngle) * baseR

  ctx.beginPath()
  ctx.moveTo(tipX, tipY)
  ctx.lineTo(baseX + perpX, baseY + perpY)
  ctx.lineTo(baseX - perpX, baseY - perpY)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()

  ctx.restore()
}

export function drawBlurScale(ctx, circle) {
  ctx.save()
  ctx.filter = 'none'
  ctx.globalAlpha = 1

  const b = circle.blur
  const lineX = circle.x + circle.radius + 120
  const topY = circle.y - circle.radius
  const bottomY = circle.y + circle.radius
  const lineLen = bottomY - topY
  const color = '#888888'

  // Vertical line
  ctx.beginPath()
  ctx.moveTo(lineX, topY)
  ctx.lineTo(lineX, bottomY)
  ctx.strokeStyle = color
  ctx.lineWidth = 1.5
  ctx.stroke()

  // Tick marks — left side only
  const tickCount = 5
  for (let i = 0; i <= tickCount; i++) {
    const frac = i / tickCount
    const y = topY + lineLen * frac

    ctx.beginPath()
    ctx.moveTo(lineX - 8, y)
    ctx.lineTo(lineX, y)
    ctx.strokeStyle = color
    ctx.lineWidth = 1
    ctx.stroke()
  }

  // Triangle marker
  const t = (b.current - b.min) / (b.max - b.min)
  const markerY = topY + lineLen * t
  const triSize = 8

  ctx.beginPath()
  ctx.moveTo(lineX - 12 - triSize * 1.2, markerY - triSize)
  ctx.lineTo(lineX - 12 - triSize * 1.2, markerY + triSize)
  ctx.lineTo(lineX - 12, markerY)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()

  // Potentiometer dial below the vertical line
  const potX = lineX
  const potY = bottomY + 50
  const potR = 14

  ctx.beginPath()
  ctx.arc(potX, potY, potR, 0, Math.PI * 2)
  ctx.strokeStyle = color
  ctx.lineWidth = 1.5
  ctx.stroke()

  const potAngle = t * Math.PI * 2 - Math.PI / 2
  ctx.beginPath()
  ctx.moveTo(potX, potY)
  ctx.lineTo(potX + Math.cos(potAngle) * (potR - 2), potY + Math.sin(potAngle) * (potR - 2))
  ctx.strokeStyle = color
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.restore()
}

export function drawBlurScaleBottom(ctx, circle, textShape) {
  ctx.save()
  ctx.filter = 'none'
  ctx.globalAlpha = 1

  const b = textShape.blur
  const lineY = circle.y + circle.radius + 120
  const leftX = circle.x - circle.radius
  const rightX = circle.x + circle.radius
  const lineLen = rightX - leftX
  const color = '#888888'

  // Horizontal line
  ctx.beginPath()
  ctx.moveTo(leftX, lineY)
  ctx.lineTo(rightX, lineY)
  ctx.strokeStyle = color
  ctx.lineWidth = 1.5
  ctx.stroke()

  // Tick marks — upward only
  const tickCount = 5
  for (let i = 0; i <= tickCount; i++) {
    const frac = i / tickCount
    const x = leftX + lineLen * frac

    ctx.beginPath()
    ctx.moveTo(x, lineY - 8)
    ctx.lineTo(x, lineY)
    ctx.strokeStyle = color
    ctx.lineWidth = 1
    ctx.stroke()
  }

  // Triangle marker — above the line
  const t = (b.current - b.min) / (b.max - b.min)
  const markerX = leftX + lineLen * t
  const triSize = 8

  ctx.beginPath()
  ctx.moveTo(markerX - triSize, lineY - 12 - triSize * 1.2)
  ctx.lineTo(markerX + triSize, lineY - 12 - triSize * 1.2)
  ctx.lineTo(markerX, lineY - 12)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()

  // Potentiometer dial to the left of the horizontal line
  const potX = leftX - 50
  const potY = lineY
  const innerR = 14

  ctx.beginPath()
  ctx.arc(potX, potY, innerR, 0, Math.PI * 2)
  ctx.strokeStyle = color
  ctx.lineWidth = 1.5
  ctx.stroke()

  const potAngle = t * Math.PI * 2 - Math.PI / 2
  ctx.beginPath()
  ctx.moveTo(potX, potY)
  ctx.lineTo(potX + Math.cos(potAngle) * (innerR - 2), potY + Math.sin(potAngle) * (innerR - 2))
  ctx.strokeStyle = color
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.restore()
}

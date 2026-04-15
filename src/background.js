/**
 * Background helper — optionally shows an image or video behind the canvas.
 * Call with { type: 'image', src: '/path.jpg' } or { type: 'video', src: '/path.mp4' }.
 * Call with null to clear.
 */

export function setBackground(config) {
  const video = document.getElementById('bg-video')
  const image = document.getElementById('bg-image')

  // Reset both
  video.classList.remove('active')
  image.classList.remove('active')
  video.pause()
  video.removeAttribute('src')
  image.removeAttribute('src')

  if (!config) return

  if (config.type === 'video') {
    video.src = config.src
    video.classList.add('active')
    video.play()
  } else if (config.type === 'image') {
    image.src = config.src
    image.classList.add('active')
  }
}

// Expose globally for easy console use during projection
window.setBackground = setBackground

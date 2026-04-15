import './style.css'
import { createScene } from './scene.js'
import { createRenderer } from './renderer.js'
import { setBackground } from './background.js'

const canvas = document.getElementById('canvas')
const ctx = canvas.getContext('2d')

// Resolution: render at 1080p, CSS scales to viewport
const BASE_W = 1920
const BASE_H = 1080

function resize() {
  canvas.width = BASE_W
  canvas.height = BASE_H

  const vw = window.innerWidth
  const vh = window.innerHeight
  const scale = Math.min(vw / BASE_W, vh / BASE_H)
  const w = Math.round(BASE_W * scale)
  const h = Math.round(BASE_H * scale)
  canvas.style.width = w + 'px'
  canvas.style.height = h + 'px'
  canvas.style.left = Math.round((vw - w) / 2) + 'px'
  canvas.style.top = Math.round((vh - h) / 2) + 'px'
}

resize()
window.addEventListener('resize', resize)

// Build the scene — circles and text shapes with blur animation configs
const scene = createScene(BASE_W, BASE_H)

// Kick off the render loop
const renderer = createRenderer(ctx, scene, BASE_W, BASE_H, {
  showIndicators: true,
  showOrbiter: false,
})
renderer.start()

// Optional: set a background image or video
// setBackground({ type: 'image', src: '/bg.jpg' })
// setBackground({ type: 'video', src: '/bg.mp4' })

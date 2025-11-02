// src/canvas.ts

export let CANVAS_WIDTH = window.innerWidth
export let CANVAS_HEIGHT = window.innerHeight

let canvas: HTMLCanvasElement
let ctx: CanvasRenderingContext2D

export function setupCanvas(): void {
  canvas = document.createElement('canvas')
  document.body.appendChild(canvas)
  canvas.width = CANVAS_WIDTH
  canvas.height = CANVAS_HEIGHT

  const context = canvas.getContext('2d')
  if (!context) throw new Error('Could not get 2D context')
  ctx = context
}

export function getCanvas(): HTMLCanvasElement {
  return canvas
}

export function getContext(): CanvasRenderingContext2D {
  return ctx
}

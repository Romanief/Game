import dirtTile from './assets/background/terrain_grass_block_center.png'
// import { Platform } from './platform'
import { CANVAS_HEIGHT } from './canvas'

export const GROUND_Y = 550
const TILE_WIDTH = 64
const TILE_HEIGHT = 64

let parallaxOffsetX = 0
let parallaxOffsetY = 0
let groundImage: HTMLImageElement
let backgroundImage: HTMLImageElement

// let platforms : Platform[] = [
//   new Platform(600, 350, 256, 64),
//   new Platform(300, 180, 256, 64)
// ]

const dirtImage = new Image()
dirtImage.src = dirtTile

// Set the parallax offset based on camera/player X position
export function setParallaxOffset(x: number, y: number = 0) {
  parallaxOffsetX = x
  parallaxOffsetY = y
}

// Load level assets (images) and return a promise when done loading
export function loadLevelAssets(groundSrc: string, backgroundSrc: string) {
  groundImage = new Image()
  backgroundImage = new Image()

  groundImage.src = groundSrc
  backgroundImage.src = backgroundSrc

  return Promise.all([
    new Promise<void>((resolve) => groundImage.onload = () => resolve()),
    new Promise<void>((resolve) => backgroundImage.onload = () => resolve()),
    new Promise<void>((resolve) => dirtImage.onload = () => resolve())
  ]).then(() => {})
}

// Draw the background with parallax effect based on camera/player X offset 
export function drawBackground(ctx: CanvasRenderingContext2D, width: number, height: number) {
  if (backgroundImage && backgroundImage.complete) {
    const scrollSpeedX = 0.3 // lower = slower movement = further back

    const bgWidth = backgroundImage.width

  const xOffset = -(parallaxOffsetX * scrollSpeedX) % bgWidth

    // Tile the background to cover full screen
    for (let x = xOffset - bgWidth; x < width; x += bgWidth) {
      ctx.drawImage(backgroundImage, x, 0, bgWidth, height)
    }

  } else {
    ctx.fillStyle = '#27e2ffff' // fallback sky blue
    ctx.fillRect(0, 0, width, height)
  }
}

// Draw the ground tiles and fill dirt beneath based on camera X offset 
export function drawGround(ctx: CanvasRenderingContext2D, width: number, cameraX: number) {
  const tilesAcross = Math.ceil(width / TILE_WIDTH) + 2

  for (let i = 0; i < tilesAcross; i++) {
    const screenX = -cameraX % TILE_WIDTH - TILE_WIDTH + i * TILE_WIDTH
    // const worldX = Math.floor(cameraX / TILE_WIDTH) * TILE_WIDTH + i * TILE_WIDTH

    // Draw the top grass tile
    ctx.drawImage(groundImage, screenX, GROUND_Y, TILE_WIDTH, TILE_HEIGHT)

    // Fill vertical dirt beneath the ground
    for (let y = GROUND_Y + TILE_HEIGHT; y < CANVAS_HEIGHT; y += TILE_HEIGHT) {
      ctx.drawImage(dirtImage, screenX, y, TILE_WIDTH, TILE_HEIGHT)
    }
  }
}

export const GROUND_LEVEL = GROUND_Y
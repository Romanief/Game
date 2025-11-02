import { Player } from './player'
import { Platform } from './platform'
import { InputHandler } from './input'
import { drawBackground, drawGround, setParallaxOffset } from './level'
import { CANVAS_WIDTH, CANVAS_HEIGHT, getContext } from './canvas'

export class Game {
  private ctx: CanvasRenderingContext2D
  private input: InputHandler
  private player: Player
  private platforms: Platform[]
  private cameraX = 0
  private cameraTargetX = 0
  private isPaused = false

  constructor() {
    this.ctx = getContext()
    this.input = new InputHandler()
    this.player = new Player()

    // todo: load platforms from level data
    this.platforms = [
      new Platform(600, 350, 256, 64),
      new Platform(300, 180, 256, 64)
    ]

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') this.isPaused = !this.isPaused
    })
  }

  update() {
    if (this.isPaused) return   // skip updates when paused

    // todo: improve input handling
    if (this.input.isPressed('ArrowLeft')) this.player.moveLeft()
    if (this.input.isPressed('ArrowRight')) this.player.moveRight()
    if (this.input.justPressed('ArrowUp')) this.player.jump()

    // simple camera follow logic
    const SCROLL_MARGIN = 400
    const playerCenterX = this.player.x + this.player.width / 2
    const playerScreenX = playerCenterX - this.cameraX

    // adjust camera target based on player position
    if (playerScreenX > CANVAS_WIDTH - SCROLL_MARGIN) {
      this.cameraTargetX = playerCenterX - (CANVAS_WIDTH - SCROLL_MARGIN)
    } else if (playerScreenX < SCROLL_MARGIN) {
      this.cameraTargetX = playerCenterX - SCROLL_MARGIN
    }

    this.cameraX += (this.cameraTargetX - this.cameraX) * 0.1

    // update parallax background
    setParallaxOffset(this.cameraX)
    this.player.applyPhysics()
    this.player.resolvePlatformCollision(this.platforms)
    this.player.resolveGroundCollision(550)
    this.player.updateAnimation()
    this.input.update()
  }

  draw() {
    drawBackground(this.ctx, CANVAS_WIDTH, CANVAS_HEIGHT)
    drawGround(this.ctx, CANVAS_WIDTH, this.cameraX)

    for (const platform of this.platforms) {
      platform.draw(this.ctx, this.cameraX)
    }

    this.player.draw(this.ctx, this.cameraX)

    // draw pause overlay 
    if (this.isPaused) {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
      this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
      this.ctx.fillStyle = 'white'
      this.ctx.font = '32px sans-serif'
      this.ctx.textAlign = 'center'
      this.ctx.fillText('Paused', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2)
    }
  }
}

import platformSprite from './assets/background/terrain_grass_horizontal_middle.png'
import platformSpriteLeft from './assets/background/terrain_grass_horizontal_overhang_left.png'
import platformSpriteRight from './assets/background/terrain_grass_horizontal_overhang_right.png'  

export class Platform {
  x: number
  y: number
  width: number
  height: number

  private spriteImage: HTMLImageElement
  private spriteImageLeft: HTMLImageElement
  private spriteImageRight: HTMLImageElement

  constructor(x: number, y: number, width: number, height: number) {
    this.x = x
    this.y = y
    this.width = width
    this.height = height

    this.spriteImage = new Image()
    this.spriteImageLeft = new Image()
    this.spriteImageRight = new Image()
    this.spriteImage.src = platformSprite
    this.spriteImageLeft.src = platformSpriteLeft
    this.spriteImageRight.src = platformSpriteRight
  }

  draw(ctx: CanvasRenderingContext2D, cameraX: number) {
    const tileWidth = 64
    const tileCount = Math.floor(this.width / tileWidth)
    const screenX = this.x - cameraX

    // Draw left cap
    ctx.drawImage(this.spriteImageLeft, screenX, this.y, tileWidth, this.height)

    // Draw middle tiles (skip first and last tile if width ≥ 3 tiles)
    for (let i = 1; i < tileCount - 1; i++) {
      const tileX = screenX + i * tileWidth
      ctx.drawImage(this.spriteImage, tileX, this.y, tileWidth, this.height)
    }

    // Draw right cap
    const rightX = screenX + (tileCount - 1) * tileWidth
    ctx.drawImage(this.spriteImageRight, rightX, this.y, tileWidth, this.height)
  }


  // Check if player intersects from above
  checkLanding(playerX: number, playerY: number, playerW: number, playerH: number, playerDY: number): boolean {
    const prevBottom = playerY + playerH
    const nextBottom = playerY + playerH + playerDY
    const platformTop = this.y

    const horizontal = playerX + playerW > this.x && playerX < this.x + this.width
    const vertical = prevBottom <= platformTop && nextBottom >= platformTop

    return horizontal && vertical
  }

  // Check if standing directly on top
  isStandingOn(playerX: number, playerY: number, playerW: number, playerH: number): boolean {
    const playerBottom = playerY + playerH
    return playerBottom === this.y &&
      playerX + playerW > this.x &&
      playerX < this.x + this.width
  }
}

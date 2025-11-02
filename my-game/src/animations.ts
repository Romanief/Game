export class Animation {
  private frames: HTMLImageElement[]
  private frameInterval: number
  private frameCounter: number = 0
  private currentFrame: number = 0
  private loop: boolean

  constructor(frames: HTMLImageElement[], frameInterval = 10, loop = true) {
    this.frames = frames
    this.frameInterval = frameInterval
    this.loop = loop
  }

  update() {
    this.frameCounter++
    if (this.frameCounter >= this.frameInterval) {
      this.frameCounter = 0
      this.currentFrame++

      if (this.currentFrame >= this.frames.length) {
        this.currentFrame = this.loop ? 0 : this.frames.length - 1
      }
    }
  }

  reset() {
    this.currentFrame = 0
    this.frameCounter = 0
  }

  getFrame(): HTMLImageElement {
    return this.frames[this.currentFrame]
  }
}

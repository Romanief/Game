export class Pause {
  private isPaused: boolean = false
  
  toggle() {
    this.isPaused = !this.isPaused
  }

  get paused() {
    return this.isPaused
  } 

  showPauseScreen(ctx: CanvasRenderingContext2D, canvasWidth: number, canvasHeight: number) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)

    ctx.fillStyle = 'white'
    ctx.font = '32px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Paused', canvasWidth / 2, canvasHeight / 2)
  }
}
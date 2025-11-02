export class InputHandler {
  private keysDown = new Set<string>()
  private keysJustPressed = new Set<string>()
  private keysJustReleased = new Set<string>()

  constructor() {
    window.addEventListener('keydown', (e) => {
      if (!this.keysDown.has(e.code)) {
        this.keysJustPressed.add(e.code)
      }
      this.keysDown.add(e.code)
    })

    window.addEventListener('keyup', (e) => {
      this.keysDown.delete(e.code)
      this.keysJustReleased.add(e.code)
    })
  }

  // Check if a key is being held
  isPressed(code: string) {
    return this.keysDown.has(code)
  }

  // True only on the frame the key was just pressed
  justPressed(code: string) {
    return this.keysJustPressed.has(code)
  }

  // True only on the frame the key was just released
  justReleased(code: string) {
    return this.keysJustReleased.has(code)
  }

  // Call this once at the END of every frame
  update() {
    this.keysJustPressed.clear()
    this.keysJustReleased.clear()
  }
}

import { Animation } from './animations'

import walkRightA from './assets/character/character_beige_walk_right_a.png'
import walkRightB from './assets/character/character_beige_walk_right_b.png'
import walkLeftA from './assets/character/character_beige_walk_left_a.png'
import walkLeftB from './assets/character/character_beige_walk_left_b.png'
import JumpRight from './assets/character/character_beige_jump_right.png'
import JumpLeft from './assets/character/character_beige_jump_left.png'
import idle from './assets/character/character_beige_front.png'
import type { Platform } from './platform'

type Direction = 'left' | 'right'
type PlayerState = 'idle' | 'walk' | 'jump'

const PlayerState = {
  Idle: 'idle' as PlayerState,
  Walk: 'walk' as PlayerState,
  Jump: 'jump' as PlayerState,
}
const Direction = {
  Left: 'left' as Direction,
  Right: 'right' as Direction,
}

export class Player {
  x = 100
  y = 100
  width = 64
  height = 64
  speed = 5
  dy = 0
  gravity = 0.5
  jumpStrength = -15
  grounded = false
  isMoving = false
  state = PlayerState.Idle

  private idleAnim: Animation
  private walkRightAnim: Animation
  private walkLeftAnim: Animation
  private jumpRightAnim: Animation
  private jumpLeftAnim: Animation
  private currentAnim: Animation
  private facing: Direction = Direction.Right

  constructor() {
    const imgIdle = new Image()
    imgIdle.src = idle

    const imgWalkRightA = new Image()
    imgWalkRightA.src = walkRightA

    const imgWalkRightB = new Image()
    imgWalkRightB.src = walkRightB

    const imgWalkLeftA = new Image()
    imgWalkLeftA.src = walkLeftA

    const imgWalkLeftB = new Image()
    imgWalkLeftB.src = walkLeftB
    
    const imgJumpRight = new Image()
    imgJumpRight.src = JumpRight

    const imgJumpLeft = new Image()
    imgJumpLeft.src = JumpLeft

    this.walkLeftAnim = new Animation([imgWalkLeftA, imgWalkLeftB], 10)
    this.walkRightAnim = new Animation([imgWalkRightA, imgWalkRightB], 10)
    this.jumpRightAnim = new Animation([imgJumpRight], 10, false)
    this.jumpLeftAnim = new Animation([imgJumpLeft], 10, false)
    this.idleAnim = new Animation([imgIdle])
    this.currentAnim = this.idleAnim
  }

  private setAnimation(anim: Animation) {
    if (this.currentAnim !== anim) {
      this.currentAnim = anim
      this.currentAnim.reset()
    }
  }

  moveLeft() {
    this.x -= this.speed
    this.isMoving = true
    this.state = PlayerState.Walk
    this.facing = Direction.Left
  }

  moveRight() {
    this.x += this.speed
    this.isMoving = true
    this.state = PlayerState.Walk
    this.facing = Direction.Right
  }

  jump() {
    if (this.grounded) {
      this.dy = this.jumpStrength
      this.grounded = false
      this.state = PlayerState.Jump
    }
  }

  animate() {
    // jumping
    if (this.dy !== 0) {
      if (this.facing === Direction.Left) {
        this.setAnimation(this.jumpLeftAnim)
      } else {
        this.setAnimation(this.jumpRightAnim)
      }

    // walking
    } else if (this.state === PlayerState.Walk) {
      if (this.facing === Direction.Left) {
        this.setAnimation(this.walkLeftAnim)
      } else {
        this.setAnimation(this.walkRightAnim)
      }
    } 

    else {this.setAnimation(this.idleAnim)} // idle
  }

  applyPhysics() {
  this.dy += this.gravity
  this.y += this.dy
  this.grounded = false
  }

  fall() {
    this.y += this.dy
  }

  resolvePlatformCollision(platforms: Platform[]) {
    for (const p of platforms) {
      if (p.checkLanding(this.x, this.y, this.width, this.height, this.dy)) {
        this.y = p.y - this.height - this.dy
        this.dy = 0
        this.grounded = true
      } else if (p.isStandingOn(this.x, this.y, this.width, this.height)) {
        this.y = p.y - this.height - this.dy
        this.dy = 0
        this.grounded = true
      }
    }
  }

  resolveGroundCollision(groundY: number) {
    if (this.y + this.height >= groundY) {
      this.y = groundY - this.height
      this.dy = 0
      this.grounded = true
    }
  }

  updateAnimation() {
    this.animate()
    if (this.state !== 'jump' && !this.isMoving) {
      this.state = 'idle'
    }
    this.currentAnim.update()
  }

  draw(ctx: CanvasRenderingContext2D, cameraX: number) {
  const screenX = this.x - cameraX
  ctx.drawImage(this.currentAnim.getFrame(), screenX, this.y, this.width, this.height)
  this.isMoving = false  // here becasue we want to reset it after drawing
}
}



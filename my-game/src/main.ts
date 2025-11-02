import './style.css'
import { setupCanvas } from './canvas'
import { loadLevelAssets } from './level'
import { Game } from './game'

import groundSrc from './assets/background/terrain_grass_block_top.png'
import backgroundHills from './assets/background/background_hills.png'

setupCanvas()
const game = new Game()

function gameLoop() {
  game.update()
  game.draw()
  requestAnimationFrame(gameLoop)
}

loadLevelAssets(groundSrc, backgroundHills).then(() => {
  requestAnimationFrame(gameLoop)
})
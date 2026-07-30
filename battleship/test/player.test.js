import { beforeEach, describe, expect, it } from 'vitest'
import { Player } from '../src/player.js'
import { Board } from '../src/board.js'

describe('player', () => {
  let botPlayer, enemyBoard;

  beforeEach(() => {
    enemyBoard = new Board();
    botPlayer = new Player("bot");
  });

  it('should allow a bot player to make a random attack on an enemy board', () => {
    botPlayer.takeTurn(enemyBoard);

    expect(enemyBoard.getCellsAttacked().length).toBe(1);
  })

  it('should take 100 attacks without hitting the same place twice', () => {
    for(let i = 0; i < 100; i++) {
      botPlayer.takeTurn(enemyBoard);
    }

    expect(enemyBoard.getCellsAttacked().length).toBe(100);
  })
})
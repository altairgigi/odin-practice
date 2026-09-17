import { beforeEach, describe, expect, it } from 'vitest'
import { Player } from '../src/player.js'
import { Board } from '../src/board.js'

describe('player', () => {
  let enemyBoard, botPlayer, humanPlayer;

  beforeEach(() => {
    enemyBoard = new Board();
    botPlayer = new Player("bot");
    humanPlayer = new Player("human");
  });
  it('should allow a human player to make an attack', () => {
    let target = humanPlayer.takeTurn(enemyBoard, 2, 3);

    expect(target).toStrictEqual({row: 2, col: 3});
  })

  it('should allow a bot player to make a random attack on an enemy board', () => {
    let target = botPlayer.takeTurn(enemyBoard);

    expect(target).toHaveProperty('row');
    expect(target).toHaveProperty('col');
  })

  it('should take 100 attacks without hitting the same place twice', () => {
    for(let i = 0; i < 100; i++) {
      const { row, col } = botPlayer.takeTurn(enemyBoard);
      enemyBoard.launchAttack(row, col);
    }

    let cellsAttacked = 0;
    for(let r = 0; r < 10; r++) {
      for(let c = 0; c < 10; c++) {
        if(enemyBoard.isCellAttacked(r, c)) {
          cellsAttacked++;
        }
      }
    }

    expect(cellsAttacked).toBe(100);
  })
})
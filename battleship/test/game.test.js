import { beforeEach, describe, expect, it } from 'vitest'
import { Game } from '../src/game.js'
import { Ship } from '../src/ship.js';

describe('game - Initialisation', () => {
  let game;

  beforeEach(() => {
    game = new Game();
  })

  it('should create the human player as the first active player', () => {
    expect(game.getActivePlayer().getType()).toBe('human');
  })

  it('should create two boards', () => {
    expect(game.playerBoard).toBeDefined();
    expect(game.botBoard).toBeDefined();

    expect(game.playerBoard).not.toBe(game.botBoard);
  })
})

describe('game - Positioning', () => {
  let game;

  beforeEach(() => {
    game = new Game();
  })

  it("should place all the ships in the bot's board", () => {
    game.populateBotBoard();

    expect(game.botBoard.getShipsCount()).toBe(5);
  })

  it('should remove ships from fleet when placed with success', () => {
    game.placePlayerShip('carrier', 0, 0, 'horizontal');

    expect(game.getAvailableShips().length).toBe(4);

    const success = game.placePlayerShip('carrier', 2, 2, 'vertical');

    expect(success).toBe(false);
    expect(game.getAvailableShips().length).toBe(4);

    const hasCarrier = game.getAvailableShips().some(ship => ship.name === 'carrier');
    expect(hasCarrier).toBe(false);
  })

  it('should not remove the ships from the fleet when not place with success', () => {
    game.placePlayerShip('carrier', 0, 0, 'horizontal');
    const success = game.placePlayerShip('carrier', 0, 8, 'horizontal');

    expect(success).toBe(false);
    expect(game.getAvailableShips().length).toBe(4);
  })
})

describe('game - Run', () => {
  let game;

  beforeEach(() => {
    game = new Game();
  })

  it('should keep the same player active if the attack hits', () => {
    const ship = new Ship('cruiser', 3);

    game.botBoard.placeShip(ship, 0, 0, 'horizontal');

    game.playTurn(0, 0);

    expect(game.getActivePlayer().getType()).toBe('human');
  })

  it('should pass the turn to the bot player if the attack misses', () => {
    game.playTurn(9, 9);
    
    let botHasAttacked = false

    for(let c = 0; c <= 9; c++) {
      for(let r = 0; r <= 9; r++) {
        if(game.playerBoard[r][c] == "hit" || game.playerBoard[r][c] == "miss") {
          botHasAttacked = true;
        }
      }
    }

    expect(botHasAttacked).toBe('true');
  })

  it('should declare game over if all the ships were sunk', () => {
    const ship1 = new Ship('patrol1', 1);
    const ship2 = new Ship('patrol2', 1);
    const ship3 = new Ship('patrol3', 1);

    game.botBoard.placeShip(ship1, 0, 0, 'horizontal');
    game.botBoard.placeShip(ship2, 1, 1, 'horizontal');
    game.botBoard.placeShip(ship3, 2, 2, 'horizontal');

    game.playTurn(0, 0);
    game.playTurn(1, 1);
    game.playTurn(2, 2);

    expect(game.isGameOver()).toBe(true);

    expect(game.getWinner().getType()).toBe('human');
  })
})
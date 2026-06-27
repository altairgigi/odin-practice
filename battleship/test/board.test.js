import { beforeEach, describe, expect, it } from 'vitest'
import { Board } from '../src/board.js'
import { Ship } from '../src/ship.js'

describe('gameboard', () => {
  let gameboard;

  beforeEach(() => {
    gameboard = new Board();
  });

  it('should place a ship and correctly register the hit', () => {
    const ship = new Ship("destroyer", 2);

    gameboard.placeShip(ship, 0, 0, "horizontal");

    gameboard.launchAttack(0, 0);
    gameboard.launchAttack(0, 1);

    expect(ship.isSunk()).toBe(true);
  })

  it('should place a ship vertically and register the hit', () => {
    const ship = new Ship("cruiser", 3);

    gameboard.placeShip(ship, 0, 0, "vertical");

    gameboard.launchAttack(0, 0);
    gameboard.launchAttack(1, 0);
    gameboard.launchAttack(2, 0);

    expect(ship.isSunk()).toBe(true);
  })

  it('should record missing attacks', () => {
    gameboard.launchAttack(5, 5);

    expect(gameboard.getMissedAttacks()).toContainEqual([5, 5]);
  })

  it('should return false is some ships are still afloat and true if all are sunk', () => {
    const patrol1 = new Ship("patrol1", 1);
    const patrol2 = new Ship("patrol2", 2);

    gameboard.placeShip(patrol1, 0, 0, "horizontal");
    gameboard.placeShip(patrol2, 5, 5, "vertical");

    expect(gameboard.allSunk()).toBe(false);

    gameboard.launchAttack(0, 0);

    expect(gameboard.allSunk()).toBe(false);

    gameboard.launchAttack(5, 5);

    expect(gameboard.allSunk()).toBe(false);

    gameboard.launchAttack(6, 5);

    expect(gameboard.allSunk()).toBe(true);
  })
})
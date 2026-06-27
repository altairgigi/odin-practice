import { beforeEach, describe, expect, it } from 'vitest'
import { Ship } from '../src/ship.js'

describe('ship', () => {
  let ship;

  beforeEach(() => {
    ship = new Ship("cruiser", 3);
  });

  it('should should return false if the ship was created correctly', () => {
    expect(ship.isSunk()).toBe(false);
  })

  it('should return return false is the ship was hit only once', () => {
    ship.hit();
    expect(ship.isSunk()).toBe(false);
  })

  it('should return return true is the ship was hit trice', () => {
    ship.hit();
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  })
})

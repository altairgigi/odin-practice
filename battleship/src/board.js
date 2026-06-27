import { Ship } from '../src/ship.js'

class Board {
  _matrix;
  _placedShips;

  constructor() {
    this._matrix = Array.from({ length: 10}, () => Array(10).fill(null));
    this._placedShips = [];
    this._allSunk = false;
  }

  placeShip = (ship, r, c, orientation) => {
    this._placedShips.push(ship);

    for(let i = 0; i < ship.getLength(); i++) {
      if(orientation === "horizontal") {
        this._matrix[r][c + i] = ship;
      }
      else {
        this._matrix[r + i][c] = ship;
      }
    }
  }

  launchAttack = (r, c) => {
    if(this._matrix[r][c] !== null) {
      this._matrix[r][c].hit();
    }
    else {
      this._matrix[r][c] = "miss"
    }
  }

  allSunk = () => this._placedShips.every((ship) => {
    return ship.isSunk();
  });

  getMissedAttacks = () => {
    let missedAttacks = [];
    
    for(let r = 0; r < 10; r++) {
      for(let c = 0; c < 10; c++) {
        if(this._matrix[r][c] = "miss") {
          missedAttacks.push([r, c]);
        }
      }
    }

    return missedAttacks;
  }

}

export { Board };
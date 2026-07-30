import { Ship } from './ship.js'

class Board {
  _matrix;
  _placedShips;

  constructor() {
    this._matrix = Array.from({ length: 10}, () => Array(10).fill(null));
    this._placedShips = [];
    this._allSunk = false;
  }

  placeShip = (ship, r, c, orientation) => {
    if((0 <= r && r <= 9) && (0 <= c && c <= 9)) {
      for(let i = 0; i < ship.getLength(); i++) {
        if(orientation === "horizontal") {
          if((c + i > 9) || (this._matrix[r][c + i] != null)) {
            return false
          }
        }
        else {
          if((r + i > 9) || (this._matrix[r + i][c] != null)) {
            return false
          }
        }
      }
    }
    else {
      return false;
    }

    for(let i = 0; i < ship.getLength(); i++) {
      if(orientation === "horizontal") {
        this._matrix[r][c + i] = ship;
      }
      else {
        this._matrix[r + i][c] = ship;
      }
    }

    this._placedShips.push(ship);

    return true;
  }

  launchAttack = (r, c) => {
    if(this._matrix[r][c] !== null && this._matrix[r][c] !== "hit" && this._matrix[r][c] !== "miss") {
      this._matrix[r][c].hit();
      this._matrix[r][c] = "hit";
      return true;
    }
    else {
      this._matrix[r][c] = "miss"
      return false;
    }
  }

  allSunk = () => this._placedShips.every((ship) => {
    return ship.isSunk();
  });

  getCellsAttacked = () => {
    let cellsAttacked = [];
    
    for(let r = 0; r < 10; r++) {
      for(let c = 0; c < 10; c++) {
        if(this._matrix[r][c] === "miss" || this._matrix[r][c] === "hit") {
          cellsAttacked.push([r, c]);
        }
      }
    }

    return cellsAttacked;
  }

  isCellEmpty = (r, c) => {
    return _matrix[r][c] === null;
  }

  getShipsCount = () => {
    return this._placedShips.length;
  }

}

export { Board };
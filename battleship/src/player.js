import { Board } from "./board.js";

class Player {
  _type;
  _attacksLaunched;

  constructor(type) {
    this._type = type;
    this._attacksLaunched = [];
  }

  takeTurn(enemyBoard) {
    if(this._type === "bot") {
      let row, col;
      let alreadyAttacked = true

      while(alreadyAttacked) {
        row = Math.floor(Math.random() * 10);
        col = Math.floor(Math.random() * 10);

        alreadyAttacked = this._attacksLaunched.some((coord) => 
          coord[0] === row && coord[1] === col);
      }

      this._attacksLaunched.push([row, col]);

      enemyBoard.launchAttack(row, col);
    }
  }
  
}

export { Player };
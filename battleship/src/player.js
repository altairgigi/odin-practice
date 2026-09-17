import { Board } from "./board.js";

class Player {
  _type;

  constructor(type) {
    this._type = type;
  }

  takeTurn(enemyBoard, r = null, c = null) {
    let row = r;
    let col = c;

    if(this._type === "bot") {
      do {
        row = Math.floor(Math.random() * 10)
        col = Math.floor(Math.random() * 10)
      } while(enemyBoard.isCellAttacked(row, col))
    }

    return { row, col };
  }
  
  getType = () => this._type;

}

export { Player };
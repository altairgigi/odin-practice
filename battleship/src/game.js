import { Board } from "./board.js";
import { Player } from "./player.js";
import { Ship } from "./ship.js";

const fleet = [
  {name: 'carrier', length: 5},
  {name: 'battleship', length: 4},
  {name: 'cruiser', length: 3},
  {name: 'submarine', length: 3},
  {name: 'destroyer', length: 2}
]

class Game {
  _activePlayer;
  _activeBoard;
  _winner;

  constructor() {
    this.humanBoard = new Board();
    this.botBoard = new Board();

    this.humanPlayer = new Player('human');
    this.botPlayer = new Player('bot');

    this._activePlayer = this.humanPlayer;
    this._activeBoard = this.botBoard;

    this.playerFleet = [...fleet];

    this._winner = null;
  }

  placePlayerShip = (shipName, r, c, orientation) => {
    const shipData = this.playerFleet.find(ship => ship.name === shipName);

    if(!shipData) {
      return false;
    }

    const newShip = new Ship(shipData.name, shipData.length);
    const success = this.humanBoard.placeShip(newShip, r, c, orientation);

    if(success) {
      this.playerFleet = this.playerFleet.filter(ship => ship.name !== shipName)
      return true;
    }

    return false;
  }

  populateBotBoard = () => {
    fleet.forEach(ship => {
      const newShip = new Ship(ship.name, ship.length)

      let placed = false;

      while(!placed) {
        let r = Math.floor(Math.random() * 10);
        let c = Math.floor(Math.random() * 10);
        let orientation = Math.random() < 0.5 ? 'horizontal' : 'vertical';

        placed = this.botBoard.placeShip(newShip, r, c, orientation);
      }
    });
  }

  selectFirstPlayer = () => {
    const isHumanFirst = Math.random() < 0.5;

    if(isHumanFirst) {
      this._activePlayer = this.humanPlayer;
      this._activeBoard = this.botBoard;
    }
    else {
      this._activePlayer = this.botPlayer;
      this._activeBoard = this.humanBoard;
      this.playTurn();
    }
  }

  playTurn = (r = null, c = null) => {
    if(this.isGameOver()) {
      return;
    }

    if(this._activePlayer.getType() === 'human') {
      if(r === null || c === null) {
        return;
      }

      const {row, col} = this._activePlayer.takeTurn(this._activeBoard, r, c);
      let hit = this._activeBoard.launchAttack(row, col)

      if(hit) {
        if(this._activeBoard.allSunk()) {
          this._winner = this._activePlayer;
        }

        return;
      }
      else {
        this._activePlayer = this.botPlayer;
        this._activeBoard = this.humanBoard;
      }
    }
    
    if(this._activePlayer.getType() === 'bot') {
      let hit = true;

      while(hit) {
        let {row, col, dir} = this._activePlayer.takeTurn(this._activeBoard);
        hit = this._activeBoard.launchAttack(row, col);

        if(hit && !this._activePlayer.isHunting()) {
          this._activePlayer.memorise({row, col});
          this._activePlayer.toggleHunting();
        }
        else if(hit && this._activePlayer.isHunting()) {
          this._activePlayer.memorise(null, dir, {row, col});
        }

        if(this._activeBoard.allSunk()) {
          this._winner = this._activePlayer;
        }
      }

      if(this._activePlayer.isOneSideDone()) {
        this._activePlayer.toggleHunting();
      }
      if(!this._activePlayer.isHunting()) {
        this._activePlayer.forget();
      }

      this._activePlayer = this.humanPlayer;
      this._activeBoard = this.botBoard;
    }
  }

  isGameOver = () => this._winner != null;

  getActivePlayer = () => this._activePlayer;

  getActiveBoard = () => this._activeBoard;

  getAvailableShips = () => this.playerFleet;

  getWinner = () => this._winner;
}

export { Game };
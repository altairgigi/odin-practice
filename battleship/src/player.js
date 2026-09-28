class Player {
  _type;
  _memory;

  constructor(type) {
    this._type = type;
    this._memory = {
      firstHit: null,
      dir: null,
      lastHit: null,
      isOneSideDone: false,
      isHunting: false
    }
  }

  memorise(firstHit = null, dir = null, lastHit = null) {
    if(this._memory.firstHit === null) {
      this._memory.firstHit = firstHit;
    }
    if(this._memory.dir === null) {
      this._memory.dir = dir;
    }
    this._memory.lastHit = lastHit;
  }
  
  forget() {
    this._memory.firstHit = null;
    this._memory.dir = null;
    this._memory.lastHit = null;
    this._memory.isOneSideDone = false;
  }

  huntShip(enemyBoard) {
    if(this._memory.dir != null) {
      if(this.isOneSideDone()) {
        this._memory.dir = this._memory.dir <= 2 ? this._memory.dir + 2 : this._memory.dir - 2;
      }

      let row, col, dir = this._memory.dir;

      switch(dir) {
        case 1:
          row = this._memory.lastHit.row - 1;
          col = this._memory.lastHit.col;
          break;
        case 2:
          row = this._memory.lastHit.row;
          col = this._memory.lastHit.col + 1;
          break;
        case 3:
          row = this._memory.lastHit.row + 1;
          col = this._memory.lastHit.col;
          break;
        case 4:
          row = this._memory.lastHit.row;
          col = this._memory.lastHit.col - 1;
          break;
      }

      if((row < 0 || row > 9 || col < 0 || col > 9 || enemyBoard.isCellAttacked(row, col)) && !this.isOneSideDone()) {
        this._memory.lastHit = this._memory.firstHit;
        this._memory.isOneSideDone = true;
        return this.huntShip(enemyBoard);
      }
      else if((row < 0 || row > 9 || col < 0 || col > 9) && this.isOneSideDone()) {
        this.toggleHunting();
        return this.attackCell(enemyBoard);
      }

      return { row, col };
    }
    else {
      let row, col, dir;
      const directions = [1, 2, 3, 4];

      do {
        let randomIndex = (Math.random() * directions.length) | 0;
        dir = directions[randomIndex];
        directions.splice(randomIndex, 1);

        switch(dir) {
          case 1:
            row = this._memory.firstHit.row - 1;
            col = this._memory.firstHit.col;
            break;
          case 2:
            row = this._memory.firstHit.row;
            col = this._memory.firstHit.col + 1;
            break;
          case 3:
            row = this._memory.firstHit.row + 1;
            col = this._memory.firstHit.col;
            break;
          case 4:
            row = this._memory.firstHit.row;
            col = this._memory.firstHit.col - 1;
            break;
        }
      } while((row < 0 || row > 9 || col < 0 || col > 9 || enemyBoard.isCellAttacked(row, col)) && directions.length > 0);
      
      if(directions.length === 0 && enemyBoard.isCellAttacked(row, col)) {
        this.toggleHunting();
        return this.attackCell(enemyBoard);
      }

      return { row, col, dir };
    }
  }

  attackCell(enemyBoard) {
    let row, col;
    do {
      row = Math.floor(Math.random() * 10)
      col = Math.floor(Math.random() * 10)
    } while(enemyBoard.isCellAttacked(row, col));

    return { row, col };
  }

  takeTurn(enemyBoard, r = null, c = null) {
    let row = r;
    let col = c;
    let dir = null;

    if(this._type === "bot") {
      if(this._memory.isHunting) {
        ({row, col, dir} = this.huntShip(enemyBoard)); 
      }
      else {
        ({row, col} = this.attackCell(enemyBoard));
      }
    }

    return { row, col, dir };
  }
  
  getType = () => this._type;

  toggleHunting() {
    this._memory.isHunting = this._memory.isHunting ? false : true;
  }

  isHunting = () => this._memory.isHunting;

  isOneSideDone = () => this._memory.isOneSideDone;
}

export { Player };
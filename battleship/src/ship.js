class Ship {
  _length;
  _hits;
  _isSunk;

  constructor(length) {
    this._length = length;
    this._hits = 0;
    this._isSunk = false;
  }

  hit = () => {
    this._hits++;

    this._isSunk = this._hits == this._length;
  }

  isSunk = () => this._isSunk;

}

export { Ship };
class Ship {
  _name;
  _length;
  _hits;
  _isSunk;

  constructor(name, length) {
    this._name = name;
    this._length = length;
    this._hits = 0;
    this._isSunk = false;
  }

  hit = () => {
    this._hits++;

    this._isSunk = this._hits == this._length;
  }

  isSunk = () => this._isSunk;

  getName = () => this._name;

  getLength = () => this._length;

}

export { Ship };
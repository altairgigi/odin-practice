import { Game } from "./game"

export function InitUI() {
  const game = new Game();

  const playerBoard = document.getElementById('player-board');
  const botBoard = document.getElementById('bot-board');
  const statusMessage = document.getElementById('status-message');

  const renderBoard = (board, referenceBoard) => {
    for(let r = 0; r < 10; r++) {
      for(let c = 0; c < 10; c++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.row = r;
        cell.dataset.col = c;
       
        if(referenceBoard.isCellAttacked(r, c)) {
          cell.classList.add(referenceBoard.getCellValue(r, c));
        }
  
        board.appendChild(cell);
      }
    }
  }

  const renderBoards = () => {
    playerBoard.innerHTML = '';
    botBoard.innerHTML = '';

    renderBoard(playerBoard, game.humanBoard);
    renderBoard(botBoard, game.botBoard);
  }

  botBoard.addEventListener('click', (e) => {
    const cell = e.target.closest('.cell');
    if(!cell || game.isGameOver()) {
      return;
    }

    const r = parseInt(cell.dataset.row);
    const c = parseInt(cell.dataset.col);

    game.playTurn(r, c);

    renderBoards();

    if(game.isGameOver()) {
      statusMessage.textContent = `The winner is: the ${game.getWinner().getType()}`;
    }
  })

  game.populateBotBoard();
  game.selectFirstPlayer();
  renderBoards();
}
import { Game } from "./game.js"

export function renderUI() {
  let game = new Game();

  let playerBoard = document.getElementById('player-board');
  let botBoard = document.getElementById('bot-board');
  const statusMessage = document.getElementById('status-message');
  const resetButton = document.getElementById('reset-btn');

  resetButton.addEventListener('click', () => {
    game = new Game();

    const newPlayerBoard = playerBoard.cloneNode(false);
    playerBoard.replaceWith(newPlayerBoard);
    playerBoard = newPlayerBoard;

    const newBotBoard = botBoard.cloneNode(false);
    botBoard.replaceWith(newBotBoard);
    botBoard = newBotBoard;

    renderSetup();
  });

  const renderBoard = (board, referenceBoard, isPlayerBoard = false) => {
    board.innerHTML = '';

    for(let r = 0; r < 10; r++) {
      for(let c = 0; c < 10; c++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.row = r;
        cell.dataset.col = c;
       
        if(referenceBoard.isCellAttacked(r, c)) {
          cell.classList.add(referenceBoard.getCellValue(r, c));
        }
        else if(isPlayerBoard && referenceBoard.getCellValue(r, c) != null) {
          cell.classList.add('ship');
        }
  
        board.appendChild(cell);
      }
    }
  }

  const renderSetup = () => {
    let currentOrientation = "horizontal";
    statusMessage.textContent = "Place your ships then hit the 'ready' button!";
    botBoard.innerHTML = '';

    const setupArea = document.createElement('div');
    setupArea.id = 'setup-area';
    
    const controlArea = document.createElement('div');
    controlArea.id = 'control-area';

    const fleetList = document.createElement('div');
    fleetList.id = 'fleet-list';

    const rotateButton = document.createElement('button');
    rotateButton.id = 'rotate-btn';
    rotateButton.textContent = '[ ROTATE ]';
    rotateButton.addEventListener('click', () => {
      currentOrientation = currentOrientation === "horizontal" ? "vertical" : "horizontal";

      const shipCard = document.querySelectorAll('.ship-card');
      shipCard.forEach((card) => {
        if(currentOrientation === 'vertical') {
          card.classList.add('vertical');
          fleetList.classList.add('vertical');
        }
        else {
          card.classList.remove('vertical');
          fleetList.classList.remove('vertical');
        }});
    });

    const readyButton = document.createElement('button')
    readyButton.id = 'ready-btn';
    readyButton.textContent = '[ READY ]'
    readyButton.disabled = true;
    readyButton.addEventListener('click', () => {
      botBoard.innerHTML = '';
      renderGame();
    });

    controlArea.appendChild(rotateButton);
    controlArea.appendChild(readyButton);
    setupArea.appendChild(fleetList);
    setupArea.appendChild(controlArea);
    botBoard.appendChild(setupArea);

    const updateFleetList = () => {
      fleetList.innerHTML = '';
      const availableShips = game.getAvailableShips();

      if(availableShips.length === 0) {
        readyButton.disabled = false;
        return;
      }

      availableShips.forEach((ship) => {
        const shipCard = document.createElement('div');
        shipCard.classList.add('ship-card');
        shipCard.dataset.name = ship.name;
        shipCard.draggable = true;
        
        if(currentOrientation === 'vertical') {
          shipCard.classList.add('vertical');
        }

        shipCard.style.setProperty('--ship-length', ship.length);

        for (let i = 0; i < ship.length; i++) {
          const segment = document.createElement('div');
          segment.classList.add('ship-segment');
          shipCard.appendChild(segment);
        }

        shipCard.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', JSON.stringify({
            name: ship.name,
            orientation: currentOrientation
          }));
        });
  
        fleetList.appendChild(shipCard);
      });
    }

    renderBoard(playerBoard, game.humanBoard, true);
    updateFleetList();

    playerBoard.addEventListener('dragover', (e) => {
      e.preventDefault();
    });

    playerBoard.addEventListener('drop', (e) => {
      e.preventDefault();

      const cell = e.target.closest('.cell');
      if(!cell || game.isGameOver()) {
        return;
      }
  
      const r = parseInt(cell.dataset.row);
      const c = parseInt(cell.dataset.col);

      try {
        const data = JSON.parse(e.dataTransfer.getData('text/plain'));
        const success = game.placePlayerShip(data.name, r, c, data.orientation);

        if(success) {
          renderBoard(playerBoard, game.humanBoard, true);
          updateFleetList();
        }
      }
      catch(err) {
        console.log(err);
      }
    });
  }

  const renderGame = () => {
    const renderBoards = () => {
      renderBoard(playerBoard, game.humanBoard, true);
      renderBoard(botBoard, game.botBoard, false);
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
        statusMessage.textContent = `The winner is: the ${game.getWinner().getType()}!`;
        resetButton.classList.remove('hidden');
      }
    })
  
    game.populateBotBoard();
    game.selectFirstPlayer();
    renderBoards();

    statusMessage.textContent = "The battle commence!"
    resetButton.classList.add('hidden');
  }

  renderSetup();
}
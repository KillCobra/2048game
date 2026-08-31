export const initializeBoard = () => {
  const board = Array(4).fill().map(() => Array(4).fill(0));
  addRandomTile(board);
  addRandomTile(board);
  return board;
};

export const moveTiles = (board, direction) => {
  let newBoard = [...board];
  let score = 0;

  switch (direction) {
    case 'ArrowUp':
      for (let col = 0; col < 4; col++) {
        let column = newBoard.map(row => row[col]);
        let { newTiles, newScore } = mergeTiles(column);
        score += newScore;
        for (let row = 0; row < 4; row++) {
          newBoard[row][col] = newTiles[row];
        }
      }
      break;
    case 'ArrowDown':
      for (let col = 0; col < 4; col++) {
        let column = newBoard.map(row => row[col]).reverse();
        let { newTiles, newScore } = mergeTiles(column);
        score += newScore;
        newTiles.reverse();
        for (let row = 0; row < 4; row++) {
          newBoard[row][col] = newTiles[row];
        }
      }
      break;
    case 'ArrowLeft':
      for (let row = 0; row < 4; row++) {
        let { newTiles, newScore } = mergeTiles(newBoard[row]);
        score += newScore;
        newBoard[row] = newTiles;
      }
      break;
    case 'ArrowRight':
      for (let row = 0; row < 4; row++) {
        let { newTiles, newScore } = mergeTiles(newBoard[row].reverse());
        score += newScore;
        newTiles.reverse();
        newBoard[row] = newTiles;
      }
      break;
    default:
      return { board, score: 0 };
  }

  addRandomTile(newBoard);
  return { board: newBoard, score };
};

const mergeTiles = (tiles) => {
  let newTiles = tiles.filter(tile => tile !== 0);
  let score = 0;
  for (let i = 0; i < newTiles.length - 1; i++) {
    if (newTiles[i] === newTiles[i + 1]) {
      newTiles[i] *= 2;
      score += newTiles[i];
      newTiles[i + 1] = 0;
    }
  }
  newTiles = newTiles.filter(tile => tile !== 0);
  while (newTiles.length < 4) {
    newTiles.push(0);
  }
  return { newTiles, newScore: score };
};

const addRandomTile = (board) => {
  let emptyTiles = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (board[row][col] === 0) {
        emptyTiles.push({ row, col });
      }
    }
  }
  if (emptyTiles.length > 0) {
    const { row, col } = emptyTiles[Math.floor(Math.random() * emptyTiles.length)];
    board[row][col] = Math.random() < 0.9 ? 2 : 4;
  }
};

export const checkGameOver = (board) => {
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (board[row][col] === 0) return false;
      if (col < 3 && board[row][col] === board[row][col + 1]) return false;
      if (row < 3 && board[row][col] === board[row + 1][col]) return false;
    }
  }
  return true;
};

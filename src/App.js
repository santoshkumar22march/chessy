import React, { useState, useEffect } from 'react';
import './App.css';

// Chess piece Unicode mappings
const PIECES = {
  white: {
    king: '♔',
    queen: '♕',
    rook: '♖',
    bishop: '♗',
    knight: '♘',
    pawn: '♙'
  },
  black: {
    king: '♚',
    queen: '♛',
    rook: '♜',
    bishop: '♝',
    knight: '♞',
    pawn: '♟'
  }
};

// Initial board setup
const INITIAL_BOARD = [
  ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'], // Row 8 (black)
  ['♟', '♟', '♟', '♟', '♟', '♟', '♟', '♟'], // Row 7
  [null, null, null, null, null, null, null, null], // Row 6
  [null, null, null, null, null, null, null, null], // Row 5
  [null, null, null, null, null, null, null, null], // Row 4
  [null, null, null, null, null, null, null, null], // Row 3
  ['♙', '♙', '♙', '♙', '♙', '♙', '♙', '♙'], // Row 2
  ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖']  // Row 1 (white)
];

// Helper functions
function getPieceColor(piece) {
  if (!piece) return null;
  return '♔♕♖♗♘♙'.includes(piece) ? 'white' : 'black';
}

function getPieceType(piece) {
  if (!piece) return null;
  const pieceMap = {
    '♔': 'king', '♚': 'king',
    '♕': 'queen', '♛': 'queen',
    '♖': 'rook', '♜': 'rook',
    '♗': 'bishop', '♝': 'bishop',
    '♘': 'knight', '♞': 'knight',
    '♙': 'pawn', '♟': 'pawn'
  };
  return pieceMap[piece];
}

function isValidSquare(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

function copyBoard(board) {
  return board.map(row => [...row]);
}

// Check if a square is under attack by the opponent
function isSquareUnderAttack(board, row, col, byColor) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece && getPieceColor(piece) === byColor) {
        const moves = getPieceMoves(board, r, c, false); // Don't check for check to avoid recursion
        if (moves.some(move => move.row === row && move.col === col)) {
          return true;
        }
      }
    }
  }
  return false;
}

// Find king position
function findKing(board, color) {
  const kingPiece = PIECES[color].king;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === kingPiece) {
        return { row: r, col: c };
      }
    }
  }
  return null;
}

// Check if king is in check
function isInCheck(board, color) {
  const kingPos = findKing(board, color);
  if (!kingPos) return false;
  const opponentColor = color === 'white' ? 'black' : 'white';
  return isSquareUnderAttack(board, kingPos.row, kingPos.col, opponentColor);
}

// Get piece-specific moves (without check validation)
function getPieceMoves(board, row, col, checkForCheck = true) {
  const piece = board[row][col];
  if (!piece) return [];

  const color = getPieceColor(piece);
  const type = getPieceType(piece);
  const moves = [];

  const addMove = (r, c) => {
    if (isValidSquare(r, c)) {
      const targetPiece = board[r][c];
      if (!targetPiece || getPieceColor(targetPiece) !== color) {
        moves.push({ row: r, col: c });
      }
      return !targetPiece; // Continue in direction if empty
    }
    return false;
  };

  const addMoveIfValid = (r, c) => {
    if (isValidSquare(r, c)) {
      const targetPiece = board[r][c];
      if (!targetPiece || getPieceColor(targetPiece) !== color) {
        moves.push({ row: r, col: c });
      }
    }
  };

  switch (type) {
    case 'pawn':
      const direction = color === 'white' ? -1 : 1;
      const startRow = color === 'white' ? 6 : 1;

      // Forward move
      if (isValidSquare(row + direction, col) && !board[row + direction][col]) {
        moves.push({ row: row + direction, col });

        // Double move from start
        if (row === startRow && !board[row + 2 * direction][col]) {
          moves.push({ row: row + 2 * direction, col });
        }
      }

      // Diagonal captures
      [-1, 1].forEach(offset => {
        const newRow = row + direction;
        const newCol = col + offset;
        if (isValidSquare(newRow, newCol)) {
          const targetPiece = board[newRow][newCol];
          if (targetPiece && getPieceColor(targetPiece) !== color) {
            moves.push({ row: newRow, col: newCol });
          }
        }
      });
      break;

    case 'knight':
      const knightMoves = [
        [-2, -1], [-2, 1], [-1, -2], [-1, 2],
        [1, -2], [1, 2], [2, -1], [2, 1]
      ];
      knightMoves.forEach(([dr, dc]) => addMoveIfValid(row + dr, col + dc));
      break;

    case 'bishop':
      // Diagonal directions
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([dr, dc]) => {
        let r = row + dr, c = col + dc;
        while (addMove(r, c)) {
          r += dr;
          c += dc;
        }
      });
      break;

    case 'rook':
      // Straight directions
      [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([dr, dc]) => {
        let r = row + dr, c = col + dc;
        while (addMove(r, c)) {
          r += dr;
          c += dc;
        }
      });
      break;

    case 'queen':
      // All 8 directions
      [
        [0, 1], [0, -1], [1, 0], [-1, 0],
        [1, 1], [1, -1], [-1, 1], [-1, -1]
      ].forEach(([dr, dc]) => {
        let r = row + dr, c = col + dc;
        while (addMove(r, c)) {
          r += dr;
          c += dc;
        }
      });
      break;

    case 'king':
      // All adjacent squares
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr !== 0 || dc !== 0) {
            addMoveIfValid(row + dr, col + dc);
          }
        }
      }
      break;

    default:
      break;
  }

  return moves;
}

// Get valid moves (filtered for check)
function getValidMoves(board, row, col, castlingRights) {
  const piece = board[row][col];
  if (!piece) return [];

  const color = getPieceColor(piece);
  const type = getPieceType(piece);
  let moves = getPieceMoves(board, row, col);

  // Add castling for king
  if (type === 'king' && castlingRights) {
    const kingRow = color === 'white' ? 7 : 0;

    // Kingside castling
    if (castlingRights[color].kingside) {
      if (!board[kingRow][5] && !board[kingRow][6]) {
        // Check if king and squares are not under attack
        if (!isInCheck(board, color) &&
            !isSquareUnderAttack(board, kingRow, 5, color === 'white' ? 'black' : 'white') &&
            !isSquareUnderAttack(board, kingRow, 6, color === 'white' ? 'black' : 'white')) {
          moves.push({ row: kingRow, col: 6, castling: 'kingside' });
        }
      }
    }

    // Queenside castling
    if (castlingRights[color].queenside) {
      if (!board[kingRow][1] && !board[kingRow][2] && !board[kingRow][3]) {
        // Check if king and squares are not under attack
        if (!isInCheck(board, color) &&
            !isSquareUnderAttack(board, kingRow, 2, color === 'white' ? 'black' : 'white') &&
            !isSquareUnderAttack(board, kingRow, 3, color === 'white' ? 'black' : 'white')) {
          moves.push({ row: kingRow, col: 2, castling: 'queenside' });
        }
      }
    }
  }

  // Filter moves that would leave king in check
  moves = moves.filter(move => {
    const testBoard = copyBoard(board);
    testBoard[move.row][move.col] = testBoard[row][col];
    testBoard[row][col] = null;
    return !isInCheck(testBoard, color);
  });

  return moves;
}

// Check if game is over
function checkGameOver(board, currentPlayer, castlingRights) {
  let hasValidMoves = false;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece && getPieceColor(piece) === currentPlayer) {
        const moves = getValidMoves(board, r, c, castlingRights);
        if (moves.length > 0) {
          hasValidMoves = true;
          break;
        }
      }
    }
    if (hasValidMoves) break;
  }

  if (!hasValidMoves) {
    if (isInCheck(board, currentPlayer)) {
      return { gameOver: true, result: 'checkmate', winner: currentPlayer === 'white' ? 'black' : 'white' };
    } else {
      return { gameOver: true, result: 'stalemate' };
    }
  }

  return { gameOver: false };
}

// Convert position to algebraic notation
function toAlgebraic(row, col) {
  return String.fromCharCode(97 + col) + (8 - row);
}

function ChessGame() {
  const [board, setBoard] = useState(INITIAL_BOARD);
  const [currentPlayer, setCurrentPlayer] = useState('white');
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [validMoves, setValidMoves] = useState([]);
  const [moveHistory, setMoveHistory] = useState([]);
  const [lastMove, setLastMove] = useState(null);
  const [capturedPieces, setCapturedPieces] = useState({ white: [], black: [] });
  const [castlingRights, setCastlingRights] = useState({
    white: { kingside: true, queenside: true },
    black: { kingside: true, queenside: true }
  });
  const [gameOver, setGameOver] = useState(null);
  const [showPromotion, setShowPromotion] = useState(null);

  // Check for game over after each move
  useEffect(() => {
    const result = checkGameOver(board, currentPlayer, castlingRights);
    if (result.gameOver) {
      setGameOver(result);
    }
  }, [board, currentPlayer, castlingRights]);

  const handleSquareClick = (row, col) => {
    if (gameOver) return;

    // If no piece selected, try to select one
    if (!selectedPiece) {
      const piece = board[row][col];
      if (piece && getPieceColor(piece) === currentPlayer) {
        setSelectedPiece({ row, col });
        setValidMoves(getValidMoves(board, row, col, castlingRights));
      }
    } else {
      // Try to move piece
      const move = validMoves.find(m => m.row === row && m.col === col);
      if (move) {
        makeMove(selectedPiece, move);
      } else {
        // Deselect or select new piece
        const piece = board[row][col];
        if (piece && getPieceColor(piece) === currentPlayer) {
          setSelectedPiece({ row, col });
          setValidMoves(getValidMoves(board, row, col, castlingRights));
        } else {
          setSelectedPiece(null);
          setValidMoves([]);
        }
      }
    }
  };

  const makeMove = (from, to) => {
    const newBoard = copyBoard(board);
    const piece = board[from.row][from.col];
    const capturedPiece = board[to.row][to.col];
    const pieceType = getPieceType(piece);
    const color = getPieceColor(piece);

    // Check for pawn promotion
    if (pieceType === 'pawn') {
      const promotionRow = color === 'white' ? 0 : 7;
      if (to.row === promotionRow) {
        setShowPromotion({ from, to, board: newBoard });
        return;
      }
    }

    // Handle castling
    if (to.castling) {
      const row = from.row;
      if (to.castling === 'kingside') {
        newBoard[row][6] = piece;
        newBoard[row][4] = null;
        newBoard[row][5] = newBoard[row][7];
        newBoard[row][7] = null;
      } else {
        newBoard[row][2] = piece;
        newBoard[row][4] = null;
        newBoard[row][3] = newBoard[row][0];
        newBoard[row][0] = null;
      }
    } else {
      // Normal move
      newBoard[to.row][to.col] = piece;
      newBoard[from.row][from.col] = null;
    }

    // Update captured pieces
    if (capturedPiece) {
      const capturedColor = getPieceColor(capturedPiece);
      setCapturedPieces(prev => ({
        ...prev,
        [capturedColor]: [...prev[capturedColor], capturedPiece]
      }));
    }

    // Update castling rights
    const newCastlingRights = { ...castlingRights };
    if (pieceType === 'king') {
      newCastlingRights[color] = { kingside: false, queenside: false };
    } else if (pieceType === 'rook') {
      if (from.col === 0) {
        newCastlingRights[color].queenside = false;
      } else if (from.col === 7) {
        newCastlingRights[color].kingside = false;
      }
    }

    // Add to move history
    const notation = `${pieceType !== 'pawn' ? pieceType[0].toUpperCase() : ''}${toAlgebraic(from.row, from.col)}${capturedPiece ? 'x' : '-'}${toAlgebraic(to.row, to.col)}`;
    setMoveHistory(prev => [...prev, { notation, from, to, piece }]);

    setBoard(newBoard);
    setLastMove({ from, to });
    setCastlingRights(newCastlingRights);
    setCurrentPlayer(color === 'white' ? 'black' : 'white');
    setSelectedPiece(null);
    setValidMoves([]);
  };

  const handlePromotion = (pieceType) => {
    if (!showPromotion) return;

    const { from, to, board: newBoard } = showPromotion;
    const color = getPieceColor(board[from.row][from.col]);
    const promotedPiece = PIECES[color][pieceType];

    newBoard[to.row][to.col] = promotedPiece;
    newBoard[from.row][from.col] = null;

    setBoard(newBoard);
    setLastMove({ from, to });
    setCurrentPlayer(color === 'white' ? 'black' : 'white');
    setSelectedPiece(null);
    setValidMoves([]);
    setShowPromotion(null);
  };

  const resetGame = () => {
    setBoard(INITIAL_BOARD);
    setCurrentPlayer('white');
    setSelectedPiece(null);
    setValidMoves([]);
    setMoveHistory([]);
    setLastMove(null);
    setCapturedPieces({ white: [], black: [] });
    setCastlingRights({
      white: { kingside: true, queenside: true },
      black: { kingside: true, queenside: true }
    });
    setGameOver(null);
    setShowPromotion(null);
  };

  const renderSquare = (row, col) => {
    const piece = board[row][col];
    const isLight = (row + col) % 2 === 0;
    const isSelected = selectedPiece?.row === row && selectedPiece?.col === col;
    const isValidMove = validMoves.some(m => m.row === row && m.col === col);
    const isLastMoveSquare = lastMove && (
      (lastMove.from.row === row && lastMove.from.col === col) ||
      (lastMove.to.row === row && lastMove.to.col === col)
    );

    const kingPos = findKing(board, currentPlayer);
    const isCheck = isInCheck(board, currentPlayer) &&
                    kingPos && kingPos.row === row && kingPos.col === col;

    return (
      <div
        key={`${row}-${col}`}
        className={`square ${isLight ? 'light' : 'dark'}
          ${isSelected ? 'selected' : ''}
          ${isValidMove ? 'valid-move' : ''}
          ${isLastMoveSquare ? 'last-move' : ''}
          ${isCheck ? 'check' : ''}`}
        onClick={() => handleSquareClick(row, col)}
      >
        {piece && <span className="piece">{piece}</span>}
        {col === 0 && <span className="row-label">{8 - row}</span>}
        {row === 7 && <span className="col-label">{String.fromCharCode(97 + col)}</span>}
      </div>
    );
  };

  return (
    <div className="chess-container">
      <h1 className="title">Chess Game</h1>

      <div className="game-layout">
        <div className="left-panel">
          <div className="player-info black-player">
            <h3 className={currentPlayer === 'black' ? 'active' : ''}>
              {PIECES.black.king} Black Player
            </h3>
            <div className="captured-pieces">
              {capturedPieces.black.map((piece, idx) => (
                <span key={idx} className="captured-piece">{piece}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="board-container">
          <div className="chess-board">
            {board.map((row, rowIndex) =>
              row.map((_, colIndex) => renderSquare(rowIndex, colIndex))
            )}
          </div>
        </div>

        <div className="right-panel">
          <div className="player-info white-player">
            <h3 className={currentPlayer === 'white' ? 'active' : ''}>
              {PIECES.white.king} White Player
            </h3>
            <div className="captured-pieces">
              {capturedPieces.white.map((piece, idx) => (
                <span key={idx} className="captured-piece">{piece}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="game-info">
        <div className="status-bar">
          <div className="current-turn">
            Current Turn: <strong>{currentPlayer === 'white' ? '♔ White' : '♚ Black'}</strong>
            {isInCheck(board, currentPlayer) && !gameOver && (
              <span className="check-indicator"> - CHECK!</span>
            )}
          </div>
          <div className="move-counter">Move #{Math.floor(moveHistory.length / 2) + 1}</div>
        </div>

        <div className="controls">
          <button className="button new-game" onClick={resetGame}>
            New Game
          </button>
        </div>

        <div className="move-history">
          <h3>Move History</h3>
          <div className="moves-list">
            {moveHistory.map((move, idx) => (
              <div key={idx} className="move-item">
                {idx % 2 === 0 && <span className="move-number">{Math.floor(idx / 2) + 1}.</span>}
                <span className="move-notation">{move.notation}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {gameOver && (
        <div className="modal-overlay" onClick={resetGame}>
          <div className="modal game-over-modal" onClick={e => e.stopPropagation()}>
            <h2>Game Over!</h2>
            {gameOver.result === 'checkmate' ? (
              <div>
                <p className="result">Checkmate!</p>
                <p className="winner">
                  {gameOver.winner === 'white' ? '♔ White' : '♚ Black'} wins!
                </p>
              </div>
            ) : (
              <div>
                <p className="result">Stalemate!</p>
                <p>The game is a draw.</p>
              </div>
            )}
            <button className="button" onClick={resetGame}>New Game</button>
          </div>
        </div>
      )}

      {showPromotion && (
        <div className="modal-overlay">
          <div className="modal promotion-modal">
            <h2>Promote Pawn</h2>
            <p>Choose a piece:</p>
            <div className="promotion-choices">
              {['queen', 'rook', 'bishop', 'knight'].map(type => (
                <button
                  key={type}
                  className="promotion-choice"
                  onClick={() => handlePromotion(type)}
                >
                  {PIECES[getPieceColor(board[showPromotion.from.row][showPromotion.from.col])][type]}
                  <span className="piece-name">{type}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChessGame;

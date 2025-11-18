# Chess Game Application

A fully functional, interactive chess game built with React. Play chess with a friend on the same device with a beautiful, intuitive interface and complete chess rules implementation.

## Features

### Complete Chess Rules
- ✅ All piece movements (Pawn, Knight, Bishop, Rook, Queen, King)
- ✅ Castling (both kingside and queenside)
- ✅ Pawn promotion with piece selection modal
- ✅ Check detection with visual indicator
- ✅ Checkmate detection
- ✅ Stalemate detection
- ✅ Legal move validation

### User Interface
- 🎨 Beautiful gradient background
- 🎯 Clean, modern chess board with alternating colors
- ✨ Smooth animations and transitions
- 💡 Visual feedback for:
  - Selected pieces (green highlight)
  - Valid moves (animated dots)
  - Last move (yellow highlight)
  - Check (red pulsing highlight)
- 📱 Fully responsive design

### Game Information
- 👥 Current player indicator
- 🏆 Captured pieces display for both players
- 📝 Move history with algebraic notation
- 🎮 New Game button
- 🏁 Game over modal with winner announcement

## Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/santoshkumar22march/chessy.git
cd chessy
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Play

1. **Starting the Game**: The board is set up with white pieces at the bottom and black pieces at the top. White moves first.

2. **Making a Move**:
   - Click on a piece to select it (you can only select pieces of the current player)
   - Valid moves will be highlighted with green dots
   - Click on a highlighted square to move the piece there
   - Click elsewhere to deselect

3. **Special Moves**:
   - **Castling**: Click on your king and then click on the square two spaces toward the rook
   - **Pawn Promotion**: When a pawn reaches the opposite end, a modal will appear to choose the promoted piece

4. **Winning the Game**:
   - The game ends when a player is in checkmate (cannot escape check)
   - The game ends in a draw if there's a stalemate (no legal moves but not in check)

5. **Starting a New Game**: Click the "New Game" button at any time

## Game Features Explained

### Check Detection
When a king is under attack, it's in "check":
- The king's square will pulse red
- A "CHECK!" indicator appears
- The player must make a move to escape check

### Checkmate
When a player is in check and has no legal moves to escape:
- A victory modal appears
- The winner is announced
- Option to start a new game

### Stalemate
When a player has no legal moves but is not in check:
- A draw modal appears
- Option to start a new game

### Castling
Conditions for castling:
- King and rook haven't moved
- No pieces between king and rook
- King is not in check
- King doesn't pass through or land on a square under attack

## Building for Production

Build the app for production:
```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Deployment

### Deploy to Netlify or Vercel

1. Push your code to GitHub
2. Connect your repository to Netlify or Vercel
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy!

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/chessy",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

3. Deploy:
```bash
npm run deploy
```

## Technologies Used

- **React** - Frontend framework
- **React Hooks** - State management (useState, useEffect)
- **CSS3** - Styling with animations
- **Create React App** - Project setup

## Project Structure

```
chessy/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── App.js              # Main chess game component
│   ├── App.css             # Styling and animations
│   └── index.js            # React entry point
├── package.json            # Dependencies
└── README.md              # Documentation
```

## Code Highlights

### Game State Management
The application uses React hooks to manage game state:
- Board position
- Current player
- Selected piece
- Valid moves
- Move history
- Captured pieces
- Castling rights
- Game over status

### Move Validation
Each piece has its own movement logic:
- Pawns: Forward movement, diagonal captures, promotion
- Knights: L-shaped jumps
- Bishops: Diagonal movement
- Rooks: Straight line movement
- Queens: Combined bishop and rook movement
- Kings: One square in any direction + castling

### Check Detection
The application validates all moves to ensure:
- Players cannot move into check
- Players must escape check if in check
- Proper detection of checkmate and stalemate

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

The application is optimized for performance:
- Efficient move validation algorithms
- Minimal re-renders with proper React state management
- CSS transforms for smooth animations
- Lightweight bundle size (~10KB gzipped)

## Future Enhancements

Potential features for future versions:
- [ ] AI opponent with different difficulty levels
- [ ] En passant capture
- [ ] Timer/clock for timed games
- [ ] Move undo/redo functionality
- [ ] Game save/load functionality
- [ ] PGN export
- [ ] Online multiplayer via WebSocket
- [ ] Sound effects
- [ ] Multiple board themes
- [ ] Move hints for beginners
- [ ] Game analysis and statistics

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

Created with ❤️ by santoshkumar22march

## Acknowledgments

- Chess piece Unicode characters
- React documentation
- Create React App

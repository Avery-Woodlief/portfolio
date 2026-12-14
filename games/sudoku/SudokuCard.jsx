import { Link } from 'react-router-dom';
import './SudokuCard.css';

export default function SudokuCard() {
    return (
        <Link to="/games/sudoku" className="sudoku-card">
            <h2>Sudoku</h2>
            <p>Complete the 9 × 9 grid using logic. Choose Easy, Medium, or Hard and play with keyboard or touchscreen controls.</p>
            <span className="sudoku-card-action">Play Sudoku →</span>
        </Link>
    );
}

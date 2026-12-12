import { Link } from "react-router-dom";
import "./BitGridCard.css";

export default function BitGridCard() {
    return (
        <Link to="/games/bit-grid" className="bit-grid-card">
            <h2>Bit Grid</h2>

            <p>
                A mathematical puzzle where players flip adjacent
                binary squares to turn the entire grid blue within
                a limited number of moves.
            </p>

            <span className="bit-grid-play-button">
                Play Game →
            </span>
        </Link>
    );
}
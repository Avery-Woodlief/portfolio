import { Link } from "react-router-dom";
import "./BitGridCard.css";

export default function BitGridCard() {
    return (
        <Link to="/games/bit-grid" className="bit-grid-card">
            <h2>Bit Grid</h2>

            <p>
                A mathematical puzzle where players flip a selection of
                binary squares to flip their state.
                The goal is to make the entire board one single color.
            </p>

            <span className="bit-grid-play-button">
                Play Game →
            </span>
        </Link>
    );
}
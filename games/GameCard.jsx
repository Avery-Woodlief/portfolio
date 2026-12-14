import { Link } from "react-router-dom";
import "./GameCard.css";

export default function GameCard({ title, description, path, buttonText = "Play Game →" }) {
    return (
        <Link to={path} className="game-card">

            <h2>{title}</h2>

            <p>{description}</p>

            <span className="game-card-play-button">
                {buttonText}
            </span>

        </Link>
    );
}
import { Link, useLocation } from "react-router-dom";
import "./navbar_styles.css";

export default function Navbar() {
    const location = useLocation();
    const isFrontPage = location.pathname === "/";

    return (
        <nav className="navbar">
            <span className="navbar-name">
                Avery Woodlief
            </span>

            <div className="navbar-links">
                {!isFrontPage && (
                    <Link to="/">Frontpage</Link>
                )}

                <Link to="/resume">Resume</Link>
            </div>
        </nav>
    );
}
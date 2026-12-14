import React, { useEffect, useState } from "react";
import { getProjects } from "./github.js";
import "./project_styles.css";
//import BitGridCard from "../games/bit-grid/BitGridCard.jsx";
//import SudokuCard from '../games/sudoku/SudokuCard.jsx';

import GameCard from "../games/GameCard.jsx";
import games from "../games/games.js";

export default function Projects() {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;
        getProjects()
            .then(data => { if (active) setRepos(data); })
            .catch(err => { if (active) setError(err.message); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, []);

    return (
        <main className="projects-page">
            <section className="games-section">

                <h1>Games</h1>

                <div className="games-grid">
                    {games.map(game => (
                        <GameCard
                            key={game.id}
                            title={game.title}
                            description={game.description}
                            path={game.path}
                        />
                    ))}

                </div>

            </section>

            <header className="projects-header">
                <h1>Projects</h1>
                <p>A collection of my software development projects, tools, and practical applications of technology.</p>
            </header>
            {loading && <p role="status">Loading repositories...</p>}
            {error && <p role="alert">{error}</p>}
            {!loading && !error && repos.length === 0 && <p>No projects found.</p>}
            <div className="projects-grid">
                {repos.map(repo => (
                    <a className="project-card" key={repo.id ?? repo.html_url}
                       href={repo.html_url} target="_blank" rel="noopener noreferrer">
                        <div className="project-header">
                            <h2>{repo.name}</h2>
                            <span aria-hidden="true">↗</span>
                        </div>
                        <p>{repo.description ?? "No description"}</p>
                        <div className="project-tags">
                            <span>GitHub</span>
                            {repo.language && <span>{repo.language}</span>}
                        </div>
                    </a>
                ))}
            </div>
        </main>
    );
}


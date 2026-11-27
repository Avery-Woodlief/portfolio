


import React, { useEffect, useState } from "react";
import { getExperiments } from "../projects/github.js";
import codepenProjects from "./codepen_projects.json";
import "./experiments_styles.css";

export default function Experiments() {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;
        getExperiments()
            .then(data => { if (active) setRepos(data); })
            .catch(err => { if (active) setError(err.message); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, []);

    const experiments = [
        ...repos.map(repo => ({
            title: repo.name,
            description: repo.description ?? "No description",
            url: repo.html_url,
            language: repo.language,
            source: "GitHub"
        })),
        ...codepenProjects.map(project => ({
            title: project.title,
            description: project.descr ?? "No description",
            url: project.url,
            language: null,
            source: "CodePen"
        }))
    ];

    return (
        <main className="experiments-page">
            <header className="experiments-header">
                <h1>Experiments</h1>
                <p>A collection of prototypes, mathematical explorations, and creative programming experiments.</p>
            </header>
            {loading && <p role="status">Loading GitHub experiments...</p>}
            {error && <p role="alert">GitHub experiments unavailable: {error}</p>}
            {!loading && !error && experiments.length === 0 && <p>No experiments found.</p>}
            <div className="experiments-grid">
                {experiments.map(experiment => (
                    <a className="experiment-card" key={experiment.url}
                       href={experiment.url} target="_blank" rel="noopener noreferrer">
                        <div className="experiment-header">
                            <h2>{experiment.title}</h2>
                            <span aria-hidden="true">↗</span>
                        </div>
                        <p>{experiment.description}</p>
                        <div className="experiment-tags">
                            <span>{experiment.source}</span>
                            {experiment.language && <span>{experiment.language}</span>}
                        </div>
                    </a>
                ))}
            </div>
        </main>
    );
}


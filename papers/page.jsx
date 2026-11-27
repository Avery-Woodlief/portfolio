import React from "react";
import { papers } from "./papers.js";
import "./papers_styles.css";

const documents = import.meta.glob("./documents/*.pdf", {
    eager: true,
    query: "?url",
    import: "default"
});

export default function Papers() {
    return (
        <main className="papers-page">
            <header className="papers-header">
                <h1>Mathematics Papers</h1>
                <p>
                    A collection of mathematical papers, proofs,
                    and explorations.
                </p>
            </header>

            <div className="papers-grid">
                {papers.map(paper => {
                    const url = documents[`./documents/${paper.file}`];

                    return (
                        <article className="paper-card" key={paper.id}>
                            <h2>{paper.title}</h2>

                            {paper.date && (
                                <span className="paper-date">
                                    {paper.date}
                                </span>
                            )}

                            <p>{paper.description}</p>

                            <div className="paper-tags">
                                {paper.subjects.map(subject => (
                                    <span key={subject}>{subject}</span>
                                ))}
                            </div>

                            {url ? (
                                <div className="paper-actions">
                                    <a
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View PDF ↗
                                    </a>

                                    <a href={url} download={paper.file}>
                                        Download ↓
                                    </a>
                                </div>
                            ) : (
                                <span>Document unavailable</span>
                            )}
                        </article>
                    );
                })}
            </div>
        </main>
    );
}
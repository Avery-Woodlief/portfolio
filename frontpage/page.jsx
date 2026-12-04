import { Link } from "react-router-dom";
import profileImage from "./assets/profile.jpg";
import { subjects } from "../papers/papers.js";
import "./frontpage_styles.css";
import { useState, useEffect } from "react";
import { getAllLibraries } from "../projects/github.js";


const skills = {
    Mathematics: [
        "Abstract Algebra",
        "Mathematical Analysis",
        "Linear Algebra",
        "Geometry",
        "Group Theory",
        "Mathematical Literacy",
        "Analytical Reading",
        "Proof Writing"
    ],
    Technology: [
        "Python",
        "Linux",
        "Windows",
        "Command Line",
        "Web Development",
        "React",
        "PyCharm",
        "Git"
    ]
};

export default function FrontPage() {
    const [libraries, setLibraries] = useState({
        projects: [],
        experiments: [],
        documentation: {}
    });

    const [introTab, setIntroTab] = useState("introduction");

    useEffect(() => {
        getAllLibraries()
            .then(setLibraries)
            .catch(console.error);
    }, []);

    return (
        <main className="bento-grid">
            <section className="card" id="introduction">

                <div className="intro-tabs">
                    <button
                        className={introTab === "introduction" ? "active" : ""}
                        onClick={() => setIntroTab("introduction")}
                    >
                        Brief Introduction
                    </button>

                    <button
                        className={introTab === "tech-stack" ? "active" : ""}
                        onClick={() => setIntroTab("tech-stack")}
                    >
                        Tech Stack
                    </button>
                </div>

                <div className="intro-content">

                    {introTab === "introduction" && (
                        <>
                            <p>
                                I am a recent graduate of Texas A&M University, where I earned
                                a Bachelor of Science in Mathematics, graduating cum laude.
                                My academic interests include abstract algebra, cryptography,
                                and computational mathematics.
                            </p>

                            <p>
                                I am passionate about software development and enjoy applying
                                mathematical concepts to solve complex problems and create
                                practical tools. In my free time, I explore new technologies,
                                develop software, and experiment with creative programming projects.
                                I am also taking computer classes at Houston Community College to
                                expand my knowledge on computer systems, as well as software development.
                            </p>

                            <p>
                                I am currently seeking professional opportunities where I can
                                apply my analytical and technical skills while continuing to
                                learn and grow.
                            </p>
                        </>
                    )}

                    {introTab === "tech-stack" && (
                        <div className="tech-stack">
                            <div className="tech-stack-row">
                                <strong>Languages</strong>
                                <span>Python, JavaScript, HTML, CSS</span>
                            </div>

                            <div className="tech-stack-row">
                                <strong>Development Tools</strong>
                                <span>PyCharm, Jupyter Notebook, GNOME Text Editor</span>
                            </div>

                            <div className="tech-stack-row">
                                <strong>Version Control</strong>
                                <span>Git, GitHub</span>
                            </div>

                            <div className="tech-stack-row">
                                <strong>Operating Systems</strong>
                                <span>Ubuntu Linux, Windows</span>
                            </div>

                            <div className="tech-stack-row">
                                <strong>Frameworks</strong>
                                <span>React, Vite, Flask</span>
                            </div>

                            <div className="tech-stack-row">
                                <strong>Deployment</strong>
                                <span>GitHub Pages, Render</span>
                            </div>
                        </div>
                    )}

                </div>
            </section>

            <section className="card" id="photo">
                <img src={profileImage} alt="Portrait of Avery Woodlief" />
            </section>

            <section className="card" id="education">
                <h2>Education</h2>

                <div className="education-degree">
                    <h3>Texas A&M University</h3>
                    <p>Bachelor of Science in Mathematics</p>
                </div>

                <div className="education-stats">
                    <div className="education-stat">
                        <span>GPA</span>
                        <strong>3.59 / 4.00</strong>
                    </div>

                    <div className="education-stat">
                        <span>Academic Awards</span>
                        <strong>Cum Laude</strong>
                    </div>
                </div>

                <div className="education-interests">
                    <h3>Areas of Interest</h3>

                    <div className="education-subjects">
                        <span>Abstract Algebra</span>
                        <span>Cryptography</span>
                        <span>Computational Mathematics</span>
                    </div>
                </div>
            </section>

            <section className="card" id="skills">
                <h2>Skills</h2>

                {Object.entries(skills).map(([category, items]) => (
                    <div className="skill-category" key={category}>
                        <h3>{category}</h3>

                        <div className="skill-items">
                            {items.map(skill => (
                                <span className="skill-tag" key={skill}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </section>

            <section className="card" id="papers">
                <h2>Mathematics Papers</h2>

                <p>
                    A collection of mathematical papers, proofs, and explorations
                    of mathematical concepts.
                </p>

                <div className="paper-subjects">
                    {subjects.map(subject => (
                        <span key={subject}>{subject}</span>
                    ))}
                </div>

                <Link className="card-link" to="/papers">
                    <span>View Papers</span>
                    <span aria-hidden="true">→</span>
                </Link>
            </section>

            <section className="card" id="projects">
                <h2>Projects</h2>

                <p>
                    A collection of my software development projects,
                    tools, and practical applications of technology.
                </p>
                <p>
                    Below are the libraries I have used in my projects
                    (click to view the documentation).
                </p>

                <div className="library-tags">
                    {libraries.projects.map(library => (
                        <a
                            key={library}
                            href={libraries.documentation[library]}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`View ${library} documentation`}
                        >
                            {library}
                        </a>
                    ))}
                </div>

                <Link className="card-link" to="/projects">
                    <span>View Projects</span>
                    <span aria-hidden="true">→</span>
                </Link>
            </section>

            <section className="card" id="experiments">
                <h2>Experiments</h2>

                <p>
                    A collection of experimental software, mathematical
                    explorations, interactive demonstrations, and
                    proofs of concept.
                </p>

                <p>
                    Below are the libraries I have used in my experiments
                    (click to view the documentation).
                </p>

                <div className="library-tags">
                    {libraries.experiments.map(library => (
                        <a
                            key={library}
                            href={libraries.documentation[library]}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`View ${library} documentation`}
                        >
                            {library}
                        </a>
                    ))}
                </div>

                <Link className="card-link" to="/experiments">
                    <span>View Experiments</span>
                    <span aria-hidden="true">→</span>
                </Link>
            </section>
        </main>
    );
}
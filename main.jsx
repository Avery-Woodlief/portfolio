import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";

import "./variables.css";
import FrontPage from "./frontpage/page.jsx";
import Navbar from "./navbar/Navbar.jsx";
import Resume from "./resume-page/page.jsx";
import Papers from "./papers/page.jsx";
import Projects from "./projects/page.jsx";
import Experiments from "./experiments/page.jsx";
import BitGrid from "./games/bit-grid/BitGrid.jsx";
import Sudoku from './games/sudoku/Sudoku.jsx';
import SorceryStones from "./games/sorcery-stones/SorceryStones.jsx";
import ReversePong from "./games/reverse_pong/ReversePong.jsx"
import Solitaire from "./games/solitaire/Solitaire.jsx"
import Pong from "./games/pong/Pong.jsx"

function updateScale() {
    const width = window.innerWidth;
    const scale = Math.min(1.8, Math.max(0.9, 0.6 + width / 2400));

    document.documentElement.style.setProperty("--scale", scale);
}

updateScale();

window.addEventListener("resize", updateScale);

createRoot(document.getElementById("root")).render(
    <HashRouter>
        <Navbar />

        <Routes>
            <Route path="/" element={<FrontPage />} />
            <Route path="/resume" element={<Resume/>} />
            <Route path="/papers" element={<Papers />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experiments" element={<Experiments />} />
            <Route path="/games/bit-grid" element={<BitGrid />} />
            <Route path="/games/sudoku" element={<Sudoku />} />
            <Route path="/games/sorcery-stones" element={<SorceryStones />} />
            <Route path="/games/reverse_pong" element={<ReversePong />} />
            <Route path="/games/solitaire" element={<Solitaire />} />
            <Route path="/games/pong" element={<Pong />} />
        </Routes>
    </HashRouter>
);
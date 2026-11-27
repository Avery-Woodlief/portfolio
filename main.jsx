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

createRoot(document.getElementById("root")).render(
    <HashRouter>
        <Navbar />

        <Routes>
            <Route path="/" element={<FrontPage />} />
            <Route path="/resume" element={<Resume/>} />
            <Route path="/papers" element={<Papers />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experiments" element={<Experiments />} />
        </Routes>
    </HashRouter>
);
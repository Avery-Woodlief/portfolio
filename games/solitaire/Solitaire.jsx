import { useState, useEffect, useRef } from "react";
import "./Solitaire.css";

const GAME_WIDTH = 1656;
const GAME_HEIGHT = 725;

export default function Solitaire() {
    const containerRef = useRef(null);
    const viewportRef = useRef(null);
    const [zoom, setZoom] = useState(1);
    const [baseScale, setBaseScale] = useState(1);
    const [panMode, setPanMode] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const [fallbackFullscreen, setFallbackFullscreen] = useState(false);

    useEffect(() => {
        const viewport = viewportRef.current;
        const observer = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            if (width && height) {
                setBaseScale(Math.min(width / GAME_WIDTH, height / GAME_HEIGHT));
            }
        });
        observer.observe(viewport);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const update = () => {
            setFullscreen(document.fullscreenElement === containerRef.current);
            setZoom(1);
            setPanMode(false);
        };
        document.addEventListener("fullscreenchange", update);
        return () => document.removeEventListener("fullscreenchange", update);
    }, []);

    useEffect(() => {
        if (!fallbackFullscreen) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const escape = event => {
            if (event.key === "Escape") {
                setFallbackFullscreen(false);
                setZoom(1);
                setPanMode(false);
            }
        };
        window.addEventListener("keydown", escape);
        return () => {
            document.body.style.overflow = previous;
            window.removeEventListener("keydown", escape);
        };
    }, [fallbackFullscreen]);

    async function toggleFullscreen() {
        if (fallbackFullscreen) {
            setFallbackFullscreen(false);
        } else if (document.fullscreenElement === containerRef.current) {
            await document.exitFullscreen();
        } else {
            try {
                await containerRef.current.requestFullscreen();
            } catch {
                setFallbackFullscreen(true);
            }
        }
        setZoom(1);
        setPanMode(false);
    }

    function resetZoom() {
        setZoom(1);
        viewportRef.current.scrollTo(0, 0);
    }

    const scale = baseScale * zoom;
    const isFullscreen = fullscreen || fallbackFullscreen;

    return (
        <div ref={containerRef} className={fallbackFullscreen ? "solitaire-container fallback-fullscreen" : "solitaire-container"}>
            <div className="solitaire-controls">
                <button type="button" aria-label="Zoom out" onClick={() => setZoom(z => Math.max(0.5, z - 0.1))}>−</button>
                <span>{Math.round(zoom * 100)}%</span>
                <button type="button" aria-label="Zoom in" onClick={() => setZoom(z => Math.min(3, z + 0.1))}>+</button>
                <button type="button" onClick={resetZoom}>Fit</button>
                <button type="button" aria-pressed={panMode} onClick={() => setPanMode(p => !p)}>
                    {panMode ? "Pan Mode" : "Play Mode"}
                </button>
                <button type="button" onClick={toggleFullscreen}>
                    {isFullscreen ? "Exit Fullscreen" : "⛶ Fullscreen"}
                </button>
                <input type="range" aria-label="Game zoom" min="0.5" max="3" step="0.05"
                    value={zoom} onChange={e => setZoom(Number(e.target.value))} />
            </div>
            <div ref={viewportRef} className="solitaire-viewport">
                <div className="solitaire-scroll-area">
                    <div className="solitaire-stage" style={{ width: GAME_WIDTH * scale, height: GAME_HEIGHT * scale }}>
                        <iframe
                            src={`${import.meta.env.BASE_URL}games/solitaire/index.html`}
                            title="Solitaire"
                            className="solitaire-frame"
                            style={{
                                width: GAME_WIDTH,
                                height: GAME_HEIGHT,
                                transform: `scale(${scale})`,
                                pointerEvents: panMode ? "none" : "auto"
                            }}
                            allow="fullscreen; autoplay"
                            allowFullScreen
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

import { useState, useEffect, useRef } from "react";
import "./BitGrid.css";

const GAME_WIDTH = 850;
const GAME_HEIGHT = 600;

export default function BitGrid() {
    const containerRef = useRef(null);
    const viewportRef = useRef(null);

    const [zoom, setZoom] = useState(1);
    const [baseScale, setBaseScale] = useState(1);
    const [panMode, setPanMode] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const [fallbackFullscreen, setFallbackFullscreen] = useState(false);

    // Automatically resize the game.
    useEffect(() => {
        const viewport = viewportRef.current;

        const resize = () => {
            const width = viewport.clientWidth;
            const height = viewport.clientHeight;

            if (width > 0 && height > 0) {
                setBaseScale(
                    Math.min(
                        width / GAME_WIDTH,
                        height / GAME_HEIGHT
                    )
                );
            }
        };

        const observer = new ResizeObserver(resize);

        observer.observe(viewport);
        window.addEventListener("resize", resize);

        resize();

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", resize);
        };
    }, []);

    // Detect native fullscreen changes.
    useEffect(() => {
        const handleFullscreenChange = () => {
            setFullscreen(
                document.fullscreenElement === containerRef.current
            );

            setZoom(1);
        };

        document.addEventListener(
            "fullscreenchange",
            handleFullscreenChange
        );

        return () => {
            document.removeEventListener(
                "fullscreenchange",
                handleFullscreenChange
            );
        };
    }, []);

    // Prevent background scrolling in fallback fullscreen.
    useEffect(() => {
        if (!fallbackFullscreen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleEscape = event => {
            if (event.key === "Escape") {
                setFallbackFullscreen(false);
                setZoom(1);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [fallbackFullscreen]);

    const toggleFullscreen = async () => {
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
    };

    const resetZoom = () => {
        setZoom(1);
        viewportRef.current.scrollTo(0, 0);
    };

    const scale = baseScale * zoom;
    const isFullscreen = fullscreen || fallbackFullscreen;

    return (
        <div
            ref={containerRef}
            className={
                `bit-grid-container ${
                    fallbackFullscreen ? "fallback-fullscreen" : ""
                }`
            }
        >
            <div className="bit-grid-controls">

                <button onClick={() =>
                    setZoom(z => Math.max(0.5, z - 0.1))
                }>
                    −
                </button>

                <span>{Math.round(zoom * 100)}%</span>

                <button onClick={() =>
                    setZoom(z => Math.min(3, z + 0.1))
                }>
                    +
                </button>

                <button onClick={resetZoom}>
                    Fit
                </button>

                <button
                    className={panMode ? "active" : ""}
                    onClick={() => setPanMode(p => !p)}
                    aria-pressed={panMode}
                >
                    {panMode ? "Pan Mode" : "Play Mode"}
                </button>

                <button onClick={toggleFullscreen}>
                    {isFullscreen ? "Exit Fullscreen" : "⛶ Fullscreen"}
                </button>

                <input
                    type="range"
                    aria-label="Game zoom"
                    min="0.5"
                    max="3"
                    step="0.05"
                    value={zoom}
                    onChange={e => setZoom(Number(e.target.value))}
                />

            </div>

            <div
                ref={viewportRef}
                className="bit-grid-viewport"
            >
                <div className="bit-grid-scroll-area">

                    <div
                        className="bit-grid-stage"
                        style={{
                            width: GAME_WIDTH * scale,
                            height: GAME_HEIGHT * scale
                        }}
                    >
                        <iframe
                            src={`${import.meta.env.BASE_URL}games/bit-grid/index.html`}
                            title="Bit Grid"
                            className="bit-grid-frame"
                            style={{
                                width: GAME_WIDTH,
                                height: GAME_HEIGHT,
                                transform: `scale(${scale})`,
                                pointerEvents: panMode ? "none" : "auto"
                            }}
                            allowFullScreen
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}
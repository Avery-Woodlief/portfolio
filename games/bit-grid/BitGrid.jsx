import { useState, useEffect, useRef } from "react";
import "./BitGrid.css";

export default function BitGrid() {
    const GAME_WIDTH = 850;
    const GAME_HEIGHT = 600;

    const viewportRef = useRef(null);

    const [zoom, setZoom] = useState(1);
    const [baseScale, setBaseScale] = useState(1);
    const [panMode, setPanMode] = useState(false);

    useEffect(() => {
        const viewport = viewportRef.current;

        const resize = () => {
            setBaseScale(viewport.clientWidth / GAME_WIDTH);
        };

        const observer = new ResizeObserver(resize);

        observer.observe(viewport);
        resize();

        return () => observer.disconnect();
    }, []);

    const scale = baseScale * zoom;

    return (
        <div className="bit-grid-container">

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

                <button onClick={() => {
                    setZoom(1);
                    viewportRef.current.scrollTo(0, 0);
                }}>
                    Fit
                </button>

                <button
                    className={panMode ? "active" : ""}
                    onClick={() => setPanMode(p => !p)}
                    aria-pressed={panMode}
                >
                    {panMode ? "Pan Mode" : "Play Mode"}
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
                className="bit-grid-viewport"
                ref={viewportRef}
            >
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
    );
}
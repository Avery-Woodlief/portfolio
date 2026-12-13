import { useState } from "react";
import "./BitGrid.css";

export default function BitGrid() {
    const [zoom, setZoom] = useState(1);

    const zoomIn = () => {
        setZoom(z => Math.min(3, z + 0.1));
    };

    const zoomOut = () => {
        setZoom(z => Math.max(0.5, z - 0.1));
    };

    const resetZoom = () => {
        setZoom(1);
    };

    return (
        <div className="bit-grid-container">

            <div className="bit-grid-controls">
                <button onClick={zoomOut}>−</button>

                <span>{Math.round(zoom * 100)}%</span>

                <button onClick={zoomIn}>+</button>

                <button onClick={resetZoom}>Reset</button>

                <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.05"
                    value={zoom}
                    onChange={e => setZoom(Number(e.target.value))}
                />
            </div>

            <div className="bit-grid-viewport">
                <iframe
                    src={`${import.meta.env.BASE_URL}games/bit-grid/index.html`}
                    title="Bit Grid"
                    className="bit-grid-frame"
                    style={{
                        width: `${850 * zoom}px`,
                        height: `${600 * zoom}px`
                    }}
                    allowFullScreen
                />
            </div>

        </div>
    );
}
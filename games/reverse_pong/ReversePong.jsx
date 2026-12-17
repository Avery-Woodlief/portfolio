import { useEffect, useRef, useState } from 'react';
import './ReversePong.css';

const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;

export default function ReversePong() {
    const root = useRef(null);
    const viewport = useRef(null);
    const [zoom, setZoom] = useState(1);
    const [baseScale, setBaseScale] = useState(1);
    const [pan, setPan] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const [overlay, setOverlay] = useState(false);

    useEffect(() => {
        const element = viewport.current;
        const observer = new ResizeObserver(() => {
            setBaseScale(Math.min(element.clientWidth / GAME_WIDTH, element.clientHeight / GAME_HEIGHT));
        });
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const update = () => setFullscreen(document.fullscreenElement === root.current);
        document.addEventListener('fullscreenchange', update);
        return () => document.removeEventListener('fullscreenchange', update);
    }, []);

    useEffect(() => {
        if (!overlay) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const escape = (event) => {
            if (event.key === 'Escape') setOverlay(false);
        };

        window.addEventListener('keydown', escape);

        return () => {
            document.body.style.overflow = previous;
            window.removeEventListener('keydown', escape);
        };
    }, [overlay]);

    async function toggleFullscreen() {
        if (overlay) {
            setOverlay(false);
            return;
        }

        if (document.fullscreenElement === root.current) {
            await document.exitFullscreen();
            return;
        }

        try {
            if (!root.current.requestFullscreen) throw new Error('Fullscreen unavailable');
            await root.current.requestFullscreen();
        } catch {
            setOverlay(true);
        }
    }

    const changeZoom = (value) => setZoom(Math.min(3, Math.max(0.5, value)));
    const scale = baseScale * zoom;

    return (
        <section ref={root} className={`reverse-pong-game${overlay ? ' reverse-pong-overlay' : ''}`}>
            <div className="reverse-pong-toolbar">
                <button onClick={() => changeZoom(zoom - 0.1)} aria-label="Zoom out">−</button>
                <span className="reverse-pong-zoom-label">{Math.round(zoom * 100)}%</span>
                <button onClick={() => changeZoom(zoom + 0.1)} aria-label="Zoom in">+</button>
                <button onClick={() => setZoom(1)}>Fit</button>
                <button onClick={() => setPan(!pan)} aria-pressed={pan}>
                    {pan ? 'Pan Mode' : 'Play Mode'}
                </button>
                <button onClick={toggleFullscreen}>
                    {fullscreen || overlay ? 'Exit Fullscreen' : 'Fullscreen'}
                </button>
                <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.05"
                    value={zoom}
                    onChange={(event) => changeZoom(Number(event.target.value))}
                    aria-label="Game zoom"
                />
            </div>

            <div className="reverse-pong-viewport" ref={viewport}>
                <div
                    className="reverse-pong-scroll-area"
                    style={{ width: GAME_WIDTH * scale, height: GAME_HEIGHT * scale }}
                >
                    <div
                        className="reverse-pong-stage"
                        style={{ width: GAME_WIDTH * scale, height: GAME_HEIGHT * scale }}
                    >
                        <iframe
                            title="ReversePong"
                            src={`${import.meta.env.BASE_URL}games/reverse_pong/index.html`}
                            allow="fullscreen; autoplay"
                            allowFullScreen
                            style={{
                                width: GAME_WIDTH,
                                height: GAME_HEIGHT,
                                transform: `scale(${scale})`,
                                pointerEvents: pan ? 'none' : 'auto'
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
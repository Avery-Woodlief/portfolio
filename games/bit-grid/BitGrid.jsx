import "./BitGrid.css";

export default function BitGrid() {
    return (
        <div className="bit-grid-container">
            <iframe
                src={`${import.meta.env.BASE_URL}games/bit-grid/index.html`}
                title="Bit Grid"
                className="bit-grid-frame"
                allow="autoplay; fullscreen"
                allowFullScreen
            />
        </div>
    );
}
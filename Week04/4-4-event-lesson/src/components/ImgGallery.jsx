import { useState } from "react";

const images = [
    { id: 1, src: "https://picsum.photos/id/1015/800/500", alt: "River valley" },
    { id: 2, src: "https://picsum.photos/id/1018/800/500", alt: "Mountains" },
    { id: 3, src: "https://picsum.photos/id/1025/800/500", alt: "Dog" },
    { id: 4, src: "https://picsum.photos/id/1039/800/500", alt: "Waterfall" },
    { id: 5, src: "https://picsum.photos/id/1043/800/500", alt: "Forest" },
];

function ImageGallery() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const showNext = () => {
        setSelectedIndex((prev) => (prev + 1) % images.length);
    };

    const showPrevious = () => {
        setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const handleKeyDown = (event) => {
        switch (event.key) {
            case "ArrowRight":
                showNext();
                break;
            case "ArrowLeft":
                showPrevious();
                break;
            case " ":
                event.preventDefault(); // stop the page from scrolling
                setIsFullscreen((prev) => !prev);
                break;
            case "Escape":
                setIsFullscreen(false);
                break;
            default:
                break;
        }
    };

    const selectedImage = images[selectedIndex];

    return (
        <div
            tabIndex={0}
            autoFocus
            onKeyDown={handleKeyDown}
            style={{ outline: "none", padding: "16px" }}
        >
            <h2>Image Gallery</h2>
            <p>
                Arrow keys: navigate | Space: toggle fullscreen | Esc: close fullscreen
            </p>

            <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                style={{ width: "100%", maxWidth: "600px", display: "block" }}
            />
            <p>
                {selectedImage.alt} ({selectedIndex + 1} / {images.length})
            </p>

            <div style={{ display: "flex", gap: "8px" }}>
                {images.map((image, index) => (
                    <img
                        key={image.id}
                        src={image.src}
                        alt={image.alt}
                        onClick={() => setSelectedIndex(index)}
                        style={{
                            width: "100px",
                            height: "65px",
                            objectFit: "cover",
                            cursor: "pointer",
                            border:
                                index === selectedIndex
                                    ? "3px solid royalblue"
                                    : "3px solid transparent",
                        }}
                    />
                ))}
            </div>

            {isFullscreen && (
                <div
                    onClick={() => setIsFullscreen(false)}
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100vw",
                        height: "100vh",
                        background: "rgba(0, 0, 0, 0.9)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 1000,
                    }}
                >
                    <img
                        src={selectedImage.src}
                        alt={selectedImage.alt}
                        style={{ maxWidth: "90%", maxHeight: "90%" }}
                    />
                </div>
            )}
        </div>
    );
}

export default ImageGallery;

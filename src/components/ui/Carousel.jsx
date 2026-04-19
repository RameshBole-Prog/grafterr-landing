import { useCarousel } from "../../hooks/useCarousel";
import { useEffect, useState } from "react";

export default function Carousel({ items }) {
    const [itemsPerView, setItemsPerView] = useState(1);

    useEffect(() => {
        const updateView = () => {
            if (window.innerWidth >= 1024) {
                setItemsPerView(3);
            } else if (window.innerWidth >= 768) {
                setItemsPerView(2);
            } else {
                setItemsPerView(1);
            }
        };

        updateView();
        window.addEventListener("resize", updateView);

        return () => window.removeEventListener("resize", updateView);
    }, []);

    const maxIndex = Math.max(items.length - itemsPerView, 0);
    const { index, next, prev } = useCarousel(maxIndex + 1);
    
    return (
        <div className="carousel">
            <button onClick={prev}>‹</button>

            <div className="carousel-window">
                <div
                    className="carousel-track"
                    style={{
                        transform: `translateX(-${index * (100 / itemsPerView)}%)`,
                    }}
                >
                    {items.map((item, i) => (
                        <div className="carousel-item" key={i}>
                            {item}
                        </div>
                    ))}
                </div>
            </div>

            <button onClick={next}>›</button>
        </div>
    );
}
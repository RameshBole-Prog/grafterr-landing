import { useCarousel } from "../../hooks/useCarousel";
import { useEffect, useState, useRef } from "react";

export default function Carousel({ items }) {
  const [itemsPerView, setItemsPerView] = useState(1);

  // 👉 Swipe refs
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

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

  // 👉 Swipe logic
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;

    if (diff > 50) {
      next(); // swipe left
    } else if (diff < -50) {
      prev(); // swipe right
    }
  };

  return (
    <div className="carousel">
      
      {/* 👉 Disable when at start */}
      <button onClick={prev} disabled={index === 0}>
        ‹
      </button>

      <div
        className="carousel-window"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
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

      {/* 👉 Disable when at end */}
      <button
        onClick={next}
        disabled={index >= maxIndex}
      >
        ›
      </button>

    </div>
  );
}
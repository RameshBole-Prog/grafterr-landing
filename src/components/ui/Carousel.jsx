import { useCarousel } from "../../hooks/useCarousel";

export default function Carousel({ items }) {
  const { index, next, prev } = useCarousel(items.length);

  return (
    <div className="carousel">
      
      <button onClick={prev} className="nav-btn">‹</button>

      <div className="carousel-window">
        <div
          className="carousel-track"
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {items.map((item) => (
            <div className="carousel-item" key={item.id}>
              {item}
            </div>
          ))}
        </div>
      </div>

      <button onClick={next} className="nav-btn">›</button>

    </div>
  );
}
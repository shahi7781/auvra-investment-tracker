import { useState } from "react";
import { colors } from "../styles/theme";

function SwipeCarousel({ items }) {
  const [activeIndex, setActiveIndex] = useState(0);

  function handleScroll(e) {
    const scrollLeft = e.target.scrollLeft;
    const cardWidth = e.target.offsetWidth;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(index);
  }

  return (
    <div>
      <div style={carouselStyle} onScroll={handleScroll}>
        {items.map((item, index) => (
          <div key={index} style={slideStyle}>
            {item}
          </div>
        ))}
      </div>

      <div style={indicatorWrapStyle}>
        {items.map((_, index) => (
          <span
            key={index}
            style={{
              ...indicatorStyle,
              width: activeIndex === index ? "18px" : "6px",
              background:
                activeIndex === index ? colors.blue : colors.border,
            }}
          />
        ))}
      </div>
    </div>
  );
}

const carouselStyle = {
  display: "flex",
  overflowX: "auto",
  overflowY: "hidden",
  scrollSnapType: "x mandatory",
  scrollBehavior: "smooth",
  WebkitOverflowScrolling: "touch",
  gap: "0px",
  scrollbarWidth: "none",
};

const slideStyle = {
  minWidth: "100%",
  maxWidth: "100%",
  scrollSnapAlign: "start",
  overflow: "hidden",
  boxSizing: "border-box",
};

const indicatorWrapStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "6px",
  marginTop: "12px",
  position: "relative",
  zIndex: 5,
  background: "transparent",
};

const indicatorStyle = {
  height: "6px",
  borderRadius: "999px",
  transition: "0.2s ease",
  display: "inline-block",
  flexShrink: 0,
  boxShadow: "none",
};

export default SwipeCarousel;
"use client";

import { services } from "@/utils/constants";
import ServiceCard from "./card";
import { useState, useRef, useEffect } from "react";

const ServicesList = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollButtons();
    window.addEventListener('resize', checkScrollButtons);
    return () => window.removeEventListener('resize', checkScrollButtons);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      // Get the first card element to calculate its actual width
      const container = scrollContainerRef.current;
      const firstCard = container.querySelector('[role="listitem"]') as HTMLElement;
      
      if (firstCard) {
        // Get the computed gap between cards
        const containerStyle = window.getComputedStyle(container);
        const gap = parseInt(containerStyle.gap) || 16;
        
        // Scroll exactly one card width + gap
        const scrollAmount = firstCard.offsetWidth + gap;
        
        const newScrollLeft = direction === 'left'
          ? container.scrollLeft - scrollAmount
          : container.scrollLeft + scrollAmount;
        
        container.scrollTo({
          left: newScrollLeft,
          behavior: 'smooth'
        });
        
        setTimeout(checkScrollButtons, 300);
      }
    }
  };

  return (
    <nav className="relative max-w-7xl mx-auto" aria-label="Services carousel">
      {/* Scrollable Container */}
      <div
        ref={scrollContainerRef}
        onScroll={checkScrollButtons}
        className="flex overflow-x-auto gap-4 md:gap-8 px-4 py-4 scrollbar-hide scroll-smooth snap-x snap-mandatory"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
        role="list"
      >
        {services.map((item) => (
          <div key={item.title} className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[350px] snap-start" role="listitem">
            <ServiceCard
              title={item.title}
              description={item.desc}
              href={item.href}
              icon={item.icon}
              number={item.number}
            />
          </div>
        ))}
      </div>

      {/* Navigation Buttons Below */}
      <div className="flex justify-center items-center gap-4 mt-8" role="group" aria-label="Carousel navigation">
        <button
          onClick={() => scroll('left')}
          disabled={!canScrollLeft}
          className={`bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent ${
            !canScrollLeft ? 'opacity-30 cursor-not-allowed' : 'opacity-100 hover:scale-110'
          }`}
          aria-label="Scroll left"
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="#002A68" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <button
          onClick={() => scroll('right')}
          disabled={!canScrollRight}
          className={`bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent ${
            !canScrollRight ? 'opacity-30 cursor-not-allowed' : 'opacity-100 hover:scale-110'
          }`}
          aria-label="Scroll right"
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="#002A68" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </nav>
  );
};

export default ServicesList;

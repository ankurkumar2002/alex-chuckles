import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../data';

const variants = {
  enter: (direction: number) => {
    return {
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    };
  }
};

const TestimonialSlider: React.FC = () => {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const testimonialIndex = page % testimonials.length;

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setPage(page + newDirection);
  };
  
  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(interval);
  }, [page]);

  return (
    <div className="relative w-full max-w-3xl mx-auto h-64 flex items-center justify-center overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="absolute w-full h-full flex items-center justify-center"
        >
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <p className="text-xl md:text-2xl italic font-medium text-light-text dark:text-dark-text">
              "{testimonials[testimonialIndex].quote}"
            </p>
            <p className="mt-4 text-lg font-bold font-display text-primary-dark dark:text-primary">
              - {testimonials[testimonialIndex].author}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {testimonials[testimonialIndex].publication}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => {
                const newDirection = index > testimonialIndex ? 1 : -1;
                setDirection(newDirection);
                setPage(page - testimonialIndex + index);
            }}
            className={`w-3 h-3 rounded-full transition-colors ${testimonialIndex === index ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;
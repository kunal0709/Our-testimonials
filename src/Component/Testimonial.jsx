import React, { useState } from 'react';
import Card from './Card';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import '../style/testimonial.css';

const Testimonial = ({ reviews }) => {
  const [index, setIndex] = useState(0);

  // 🔹 Left Button: Previous review
  function leftShiftHandler() {
    if (index - 1 < 0) {
      setIndex(reviews.length - 1);
    } else {
      setIndex(index - 1);
    }
  }

  // 🔹 Right Button: Next review
  function rightShiftHandler() {
    if (index + 1 > reviews.length - 1) {
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
  }

  // 🔹 Surprise Me Button: Random review
  function surpriseHandler() {
    let randomIndex = Math.floor(Math.random() * reviews.length);

    // agar same index mil gaya to dobara random lo
    while (randomIndex === index) {
      randomIndex = Math.floor(Math.random() * reviews.length);
    }

    setIndex(randomIndex);
  }

  return (
    <div className='Cards'>
      <Card reviews={reviews[index]} />

      <div className='btns'>
        <button onClick={leftShiftHandler}>
          <FaArrowLeft />
        </button>

        <button onClick={rightShiftHandler}>
          <FaArrowRight />
        </button>
      </div>

      <div>
        <button onClick={surpriseHandler}>Surprise Me</button>
      </div>
    </div>
  );
};

export default Testimonial;

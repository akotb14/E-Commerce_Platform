import React, { useState } from 'react';
import Star from './Star'; // Import Star component

interface RatingProps {
  totalStars?: number;
}

const Rating: React.FC<RatingProps> = ({ totalStars = 5 }) => {
  const [rating, setRating] = useState<number>(0);

  const handleClick = (index: number) => {
    setRating(index + 1);
  };

  return (
    <div style={{ display: 'flex' }}>
      {[...Array(totalStars)].map((_, index) => (
        <Star
          key={index}
          isButton={true}
          filled={index < rating}
          halfStarNum={0}
          onClick={() => handleClick(index)}
        />
      ))}
    </div>
  );
};

export default Rating;

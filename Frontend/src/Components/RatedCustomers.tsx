import React from 'react';
import Star from './Star';

interface RatingProps {
  totalStars?: number;
  averageRating?: number;
}

const RatedCustomers: React.FC<RatingProps> = ({ totalStars = 5, averageRating = 0 }) => {
  // Calculate the number of full and half stars based on the average rating
  const fullStars = Math.floor(averageRating);
  const halfStarNum = (averageRating % 1)*100 ;
  console.log(halfStarNum);
  const hasHalfStar = averageRating % 1 >= 0.5;
  const emptyStars = totalStars - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div style={{ display: 'flex' }}>
      {[...Array(fullStars)].map((_, index) => (
        <Star key={index} filled={true} isButton={false} halfStarNum={0} />
      ))}
      {hasHalfStar && (
        <Star key={fullStars} filled={false} isHalf={true} halfStarNum={halfStarNum} isButton={false} />
      )}
      {[...Array(emptyStars)].map((_, index) => (
        <Star key={fullStars + index + (hasHalfStar ? 1 : 0)} filled={false}halfStarNum={0} isButton={false} />
      ))}
    </div>
  );
};

export default RatedCustomers;

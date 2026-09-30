import React from 'react';

interface StarProps {
  filled: boolean;
  onClick?: () => void;
  isButton?: boolean;
  isHalf?: boolean;
  halfStarNum:number // New prop for handling half stars
}

const Star: React.FC<StarProps> = ({ filled, onClick, isButton = false, isHalf = false , halfStarNum }) => {
  const starStyle: React.CSSProperties = {
    cursor: isButton ? 'pointer' : 'default',
   
    color: filled ? '#FCF029' : '#ccc',
    position: 'relative',
    display: 'inline-block',
  };

  const halfStarStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: `${halfStarNum}%`,
    overflow: 'hidden',
    color: '#FCF029',
  };

  return (
    <span style={starStyle} onClick={isButton ? onClick : undefined}>
      <span>&#9733;</span>
      {isHalf  && !filled && (
        <span style={halfStarStyle}>
          &#9733;
        </span>
      )}
    </span>
  );
};

export default Star;

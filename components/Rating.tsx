
import React from 'react';
import { StarIcon } from './icons/Icons';

interface RatingProps {
    rating: number;
    maxRating?: number;
}

const Rating: React.FC<RatingProps> = ({ rating, maxRating = 5 }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = maxRating - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="flex items-center">
            {[...Array(fullStars)].map((_, i) => (
                <StarIcon key={`full-${i}`} className="w-5 h-5 text-yellow-400" fill="currentColor" />
            ))}
            {halfStar && <StarIcon key="half" className="w-5 h-5 text-yellow-400" fill="currentColor" />} 
            {[...Array(emptyStars)].map((_, i) => (
                <StarIcon key={`empty-${i}`} className="w-5 h-5 text-gray-300 dark:text-gray-600" fill="currentColor" />
            ))}
        </div>
    );
};

export default Rating;

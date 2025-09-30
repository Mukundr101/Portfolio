import React from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver.js';

const SkillBar = ({ skill, percentage }) => {
    const [elementRef, isVisible] = useIntersectionObserver({
        threshold: 0.5,
    });

    return (
        <div ref={elementRef} className="mb-4">
            <div className="flex justify-between mb-1">
                <span className="font-semibold text-gray-800 dark:text-white">{skill}</span>
                <span className="text-sm font-medium text-cyan-600 dark:text-cyan-400">{percentage}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div 
                    className="bg-cyan-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: isVisible ? `${percentage}%` : '0%' }}
                ></div>
            </div>
        </div>
    );
};

export default SkillBar;
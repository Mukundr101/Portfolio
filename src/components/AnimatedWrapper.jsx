import React from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const AnimatedWrapper = ({ children, delay = 0 }) => {
    const [elementRef, isVisible] = useIntersectionObserver({
        threshold: 0.1,
    });

    return (
        <div
            ref={elementRef}
            className={`transition-all duration-700 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

export default AnimatedWrapper;
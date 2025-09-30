import React from 'react';
import { useScroll } from '../hooks/useScrolls.js';
import { TypeAnimation } from 'react-type-animation';

const Hero = () => {
    return (
        <section id="hero" className="h-screen flex items-center justify-center text-center bg-gray-100 dark:bg-gray-900">
            <div 
                className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-fixed"
                style={{ 
                    backgroundImage: `url('/path/to/your/background-image.jpg')`,
                    transform: `translateY(${scrollY * 0.3}px)` // Apply parallax
                }}
            ></div>
            <div className="relative z-10 p-8">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
                    Mukund Rungta
                </h1>
                
                <TypeAnimation
                    sequence={[
                        'A Frontend Developer', 2000,
                        'A React Specialist', 2000,
                        'A UI/UX Enthusiast', 2000,
                    ]}
                    wrapper="span"
                    speed={50}
                    className="text-2xl md:text-4xl text-cyan-600 dark:text-cyan-400 font-semibold"
                    repeat={Infinity}
                />

                <div className="mt-8">
                    <a 
                        href="#projects" 
                        className="bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105"
                    >
                        View My Work
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
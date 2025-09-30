import React from 'react';
import profilePhoto from '../assets/images/profile-photo.jpg';
import useIntersectionObserver from '../hooks/useIntersectionObserver.js';
import SkillBar from './SkillBar.jsx';

const About = () => {
    const [sectionRef, isSectionVisible] = useIntersectionObserver({
        threshold: 0.2,
    });

    const skills = [
        { name: 'JavaScript (ES6+)', percentage: 90 },
        { name: 'React', percentage: 85 },
        { name: 'HTML5 & CSS3', percentage: 95 },
        { name: 'Tailwind CSS', percentage: 80 },
        { name: 'Vite', percentage: 75 },
    ];

    return (
        <section 
            id="about" 
            ref={sectionRef} 
            className={`py-20 px-6 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-100 transition-all duration-700 ease-in ${isSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12">
                    About Me
                </h2>
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/3">
                        <img 
                            src={profilePhoto} 
                            alt="Mukund Rungta"
                            className="rounded-lg shadow-2xl w-full transition-transform duration-300 transform hover:scale-105"
                        />
                    </div>
                    <div className="md:w-2/3">
                        <h3 className="text-2xl font-semibold mb-4 text-cyan-600 dark:text-cyan-400">Who I Am</h3>
                        <p className="mb-6 text-lg text-gray-600 dark:text-gray-300">
                            Hello! I'm a passionate and creative Frontend Developer...
                        </p>
                        
                        <h3 className="text-2xl font-semibold mb-4 text-cyan-600 dark:text-cyan-400">My Skills</h3>
                        <div>
                            {skills.map((skill, index) => (
                                <SkillBar key={index} skill={skill.name} percentage={skill.percentage} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
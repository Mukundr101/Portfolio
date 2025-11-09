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
            className={`py-20 px-6 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 transition-all duration-700 ease-in ${isSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold text-center mb-16">
                    About Me
                </h2>
                <div className="flex flex-col md:flex-row items-center justify-center gap-12">
                    {/* MODIFIED: Added wrapper for centering and applying the aura effect */}
                    <div className="md:w-1/3 flex justify-center">
                        <div className="profile-image-wrapper">
                            <img 
                                src={profilePhoto} 
                                alt="A portrait of Mukund Rungta"
                                // MODIFIED: Image is now a circle and sits on top of the glow
                                className="w-64 h-64 rounded-full object-cover shadow-2xl relative z-10"
                            />
                        </div>
                    </div>

                    {/* MODIFIED: Content column layout refined */}
                    <div className="md:w-2/3 max-w-lg">
                        <h3 className="text-3xl font-bold mb-4 text-cyan-600 dark:text-cyan-400">Who I Am</h3>
                        <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">
                            Hello! I'm a passionate Frontend Developer dedicated to building beautiful, intuitive, and highly performant web applications. My journey into web development began with a fascination for digital interaction, which has since evolved into a career focused on creating seamless user experiences with clean, efficient code.
                        </p>
                        
                        <h3 className="text-3xl font-bold mb-4 text-cyan-600 dark:text-cyan-400">My Skills</h3>
                        <div className="mb-8">
                            {skills.map((skill, index) => (
                                <SkillBar key={index} skill={skill.name} percentage={skill.percentage} />
                            ))}
                        </div>
                        
                        {/* MODIFIED: Button is now left-aligned on medium screens and up */}
                        <div className="mt-8 flex justify-center md:justify-start">
                            <a 
                                href="/Mukund-Rungta-resume.pdf"
                                download="Mukund-Rungta-Resume.pdf"
                                className="bg-transparent border-2 border-cyan-500 text-cyan-600 dark:text-cyan-500 font-bold py-3 px-6 rounded-lg hover:bg-cyan-500 hover:text-white transition-all duration-300"
                            >
                                Download Resume
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
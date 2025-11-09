import React from 'react';
import ProjectCard from './ProjectCard.jsx';
import AnimatedWrapper from './AnimatedWrapper.jsx';
import useIntersectionObserver from '../hooks/useIntersectionObserver.js';
import project1Image from '../assets/images/project1.png';
import project2Image from '../assets/images/project2.png';

const Projects = () => {
    const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });
    const projectsData = [
        {
            image: project1Image,
            title: 'Meme Generator',
            description: 'A modern meme generator built with React, allowing users to create and modify memes easily.',
            tags: ['React', 'Tailwind CSS', 'Vite'],
            liveUrl: '#',
            repoUrl: '#',
        },
        {
            image: project2Image,
            title: 'Assembly Engame',
            description: 'A fast, clever guessing game where the player must discover a hidden word in up to 8 attempts. For each incorrect guess, one of the game’s available languages is removed from view',
            tags: ['JavaScript', 'CSS', 'React'],
            liveUrl: '#',
            repoUrl: '#',
        },
    ];

    return (
        <section id="projects" className="py-20 px-6 bg-gray-100 dark:bg-gray-900">
            <div className="container mx-auto">
                <div ref={sectionRef}>
                    <h2 className={`text-4xl font-bold text-center text-gray-800 dark:text-white mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        My Projects
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsData.map((project, index) => (
                        <AnimatedWrapper key={index} delay={index * 150}>
                            <ProjectCard {...project} />
                        </AnimatedWrapper>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
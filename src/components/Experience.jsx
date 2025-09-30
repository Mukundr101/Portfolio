import React from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver.js';

const TimelineItem = ({ date, title, company, description }) => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.5 });
    return (
        <div ref={ref} className={`relative pl-8 pb-8 border-l-2 border-cyan-500 transition-all duration-700 ease-in-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
            <div className="timeline-item">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{date}</p>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{title}</h3>
                <h4 className="text-md font-semibold text-cyan-600 dark:text-cyan-400 mb-2">{company}</h4>
                <p className="text-gray-600 dark:text-gray-300">{description}</p>
            </div>
        </div>
    );
};

const Experience = () => {
    const experienceData = [
        {
            date: '2023 - Present',
            title: 'Frontend Developer',
            company: 'Tech Solutions Inc.',
            description: 'Led the development of responsive user interfaces using React and Tailwind CSS. Improved website performance by 20% through code optimization and lazy loading.'
        },
        {
            date: '2021 - 2023',
            title: 'Junior Web Developer',
            company: 'Creative Web Agency',
            description: 'Developed and maintained client websites using HTML, CSS, and JavaScript. Collaborated with designers to implement pixel-perfect designs.'
        }
    ];

    return (
        <section id="experience" className="py-20 px-6 bg-gray-100 dark:bg-gray-900">
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Work Experience</h2>
                <div className="relative max-w-2xl mx-auto">
                    {experienceData.map((item, index) => (
                        <TimelineItem key={index} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
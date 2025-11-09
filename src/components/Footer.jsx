import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa'; // Import icons

const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 py-8 text-center">
            <div className="container mx-auto">
                <div className="flex justify-center space-x-6 mb-4">
                    <a href="https://github.com/Mukundr101" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-cyan-500 transition-colors">
                        <FaGithub size={28} />
                    </a>
                    <a href="https://www.linkedin.com/in/mukund-rungta-48b067287/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-cyan-500 transition-colors">
                        <FaLinkedin size={28} />
                    </a>
                    {/* Add other social media links here */}
                </div>
                <p>&copy; {currentYear} Mukund Rungta. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
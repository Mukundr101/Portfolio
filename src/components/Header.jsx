import React, { useState } from 'react';
import ThemeSwitcher from './ThemeSwitcher.jsx';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { href: '#about', label: 'About' },
        { href: '#projects', label: 'Projects' },
        { href: '#contact', label: 'Contact' },
    ];

    return (
        <header className="bg-gray-100/80 dark:bg-gray-900/80 backdrop-blur-sm text-gray-800 dark:text-white sticky top-0 z-50">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#hero" className="text-xl font-bold">Mukund Rungta</a>

                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className="hover:text-cyan-500 transition-colors">
                            {link.label}
                        </a>
                    ))}
                     <ThemeSwitcher />
                </div>

                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden z-50">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={!isOpen ? "M4 6h16M4 12h16m-7 6h7" : "M6 18L18 6M6 6l12 12"}></path>
                    </svg>
                </button>
            </nav>

            <div className={`fixed top-0 left-0 h-full w-full bg-gray-100 dark:bg-gray-900 transform ${isOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out md:hidden`}>
                <div className="flex flex-col items-center justify-center h-full space-y-8">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className="text-2xl hover:text-cyan-500 transition-colors" onClick={() => setIsOpen(false)}>
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
};

export default Header;
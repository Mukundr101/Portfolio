import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 py-6 text-center">
            <div className="container mx-auto">
                <p>&copy; {currentYear} Mukund Rungta. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
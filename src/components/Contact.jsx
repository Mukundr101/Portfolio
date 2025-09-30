import React, { useState } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver.js';

const Contact = () => {
    const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.2 });
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Submitting...');
        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    access_key: "7037fcfe-23d2-4553-84d1-16f443c2a791",
                    ...formData,
                }),
            });
            const result = await res.json();
            if (result.success) {
                setStatus('Message sent successfully!');
                setFormData({ name: '', email: '', message: '' }); 
            } else {
                setStatus('Failed to send message. Please try again.');
            }
        } catch (error) {
            setStatus('An error occurred. Please try again.');
        }
    };

    return (
        <section 
            id="contact"
            ref={sectionRef}
            className={`py-20 px-6 bg-gray-100 dark:bg-gray-900 transition-all duration-700 ease-in ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            <div className="container mx-auto max-w-2xl text-center">
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Get In Touch</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-10">
                    I'm currently open to new opportunities. If you have a project in mind or just want to say hi, feel free to reach out!
                </p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <input 
                        type="text" 
                        name="name" 
                        placeholder="Your Name" 
                        required 
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-gray-200 dark:bg-gray-700  border border-gray-600 rounded-lg py-3 px-4 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <input 
                        type="email" 
                        name="email" 
                        placeholder="Your Email" 
                        required 
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-gray-200 dark:bg-gray-700  border border-gray-600 rounded-lg py-3 px-4 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <textarea 
                        name="message" 
                        placeholder="Your Message" 
                        rows="5" 
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-gray-200 dark:bg-gray-700  border border-gray-600 rounded-lg py-3 px-4 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    ></textarea>
                    <button 
                        type="submit"
                        className="w-full bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105"
                    >
                        Send Message
                    </button>
                </form>
                {status && <p className="mt-6 text-center text-gray-600 dark:text-gray-400">{status}</p>}
            </div>
        </section>
    );
};

export default Contact;
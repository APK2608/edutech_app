import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
        document.body.style.overflow = !mobileMenuOpen ? 'hidden' : '';
    };

    const closeMenu = () => {
        setMobileMenuOpen(false);
        document.body.style.overflow = '';
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo" onClick={closeMenu}>
                    <span className="logo-byju">BYJU'S</span>
                    <span className="logo-tagline">The Learning App</span>
                </Link>
                <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`} id="navLinks">
                    <li><a href="#home" className={`nav-link ${location.hash === '#home' || location.hash === '' ? 'active' : ''}`} onClick={closeMenu}>Home</a></li>
                    <li><a href="#courses" className={`nav-link ${location.hash === '#courses' ? 'active' : ''}`} onClick={closeMenu}>Courses</a></li>
                    <li><a href="#features" className={`nav-link ${location.hash === '#features' ? 'active' : ''}`} onClick={closeMenu}>Features</a></li>
                    <li><a href="#testimonials" className={`nav-link ${location.hash === '#testimonials' ? 'active' : ''}`} onClick={closeMenu}>Testimonials</a></li>
                    <li><a href="#contact" className={`nav-link ${location.hash === '#contact' ? 'active' : ''}`} onClick={closeMenu}>Contact</a></li>
                </ul>
                <div className={`nav-actions ${mobileMenuOpen ? 'active' : ''}`}>
                    <button className="btn btn-outline" id="loginBtn">Log In</button>
                    <button className="btn btn-primary" id="signupBtn">Sign Up Free</button>
                </div>
                <button
                    className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
                    id="hamburger"
                    aria-label="Toggle menu"
                    onClick={toggleMenu}
                >
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;

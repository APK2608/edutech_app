import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="logo">
                            <span className="logo-byju">BYJU'S</span>
                            <span className="logo-tagline">The Learning App</span>
                        </Link>
                        <p>India's largest ed-tech company, making learning engaging, effective, and enjoyable for students across the world.</p>
                        <div className="social-links">
                            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                            <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
                            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    <div className="footer-links-col">
                        <h4>Programs</h4>
                        <ul>
                            <li><a href="#">Classes 1-3</a></li>
                            <li><a href="#">Classes 4-7</a></li>
                            <li><a href="#">Classes 8-10</a></li>
                            <li><a href="#">Classes 11-12</a></li>
                            <li><a href="#">JEE Preparation</a></li>
                            <li><a href="#">NEET Preparation</a></li>
                        </ul>
                    </div>
                    <div className="footer-links-col">
                        <h4>Company</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                    </div>
                    <div className="footer-links-col">
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Refund Policy</a></li>
                            <li><a href="#">FAQs</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 BYJU'S. All rights reserved. Made with ❤️ for education.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch courses from backend API
        const fetchCourses = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/courses');
                setCourses(res.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching courses:", error);
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    return (
        <div className="home-page">
            {/* ========== HERO SECTION ========== */}
            <section className="hero" id="home">
                <div className="hero-bg-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                    <div className="shape shape-4"></div>
                    <div className="shape shape-5"></div>
                </div>
                <div className="container hero-container">
                    <div className="hero-content" data-animate="fade-right">
                        <div className="hero-badge">🏆 India's #1 Learning Platform</div>
                        <h1 className="hero-title">
                            Learn From <span className="gradient-text">India's Best</span> Teachers
                        </h1>
                        <p className="hero-subtitle">
                            Fall in love with learning. Engaging video lessons, personalized learning paths,
                            and expert teachers — everything you need to ace your exams and build lifelong skills.
                        </p>
                        <div className="hero-cta">
                            <button className="btn btn-primary btn-lg">
                                <i className="fas fa-rocket"></i> Start Learning Free
                            </button>
                            <button className="btn btn-glass btn-lg" id="watchDemoBtn">
                                <i className="fas fa-play-circle"></i> Watch Demo
                            </button>
                        </div>
                        <div className="hero-trust">
                            <div className="trust-avatars">
                                <div className="avatar" style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>A</div>
                                <div className="avatar" style={{ background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>S</div>
                                <div className="avatar" style={{ background: 'linear-gradient(135deg, #4facfe, #00f2fe)' }}>R</div>
                                <div className="avatar" style={{ background: 'linear-gradient(135deg, #43e97b, #38f9d7)' }}>P</div>
                            </div>
                            <p className="trust-text"><strong>1,50,000+</strong> students joined this week</p>
                        </div>
                    </div>
                    <div className="hero-visual" data-animate="fade-left">
                        <div className="hero-card-stack">
                            <div className="hero-card hero-card-1">
                                <div className="card-icon"><i className="fas fa-atom"></i></div>
                                <h4>Physics</h4>
                                <p>Motion & Forces</p>
                                <div className="card-progress"><div className="progress-fill" style={{ width: '78%' }}></div></div>
                            </div>
                            <div className="hero-card hero-card-2">
                                <div className="card-icon"><i className="fas fa-flask"></i></div>
                                <h4>Chemistry</h4>
                                <p>Organic Reactions</p>
                                <div className="card-progress"><div className="progress-fill" style={{ width: '65%' }}></div></div>
                            </div>
                            <div className="hero-card hero-card-3">
                                <div className="card-icon"><i className="fas fa-square-root-variable"></i></div>
                                <h4>Mathematics</h4>
                                <p>Calculus</p>
                                <div className="card-progress"><div className="progress-fill" style={{ width: '90%' }}></div></div>
                            </div>
                            <div className="hero-floating-badge badge-1">
                                <i className="fas fa-star"></i> 4.8 Rating
                            </div>
                            <div className="hero-floating-badge badge-2">
                                <i className="fas fa-users"></i> 15Cr+ Students
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hero-wave">
                    <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
                        <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,50 1440,60 L1440,120 L0,120 Z" fill="var(--bg-primary)" />
                    </svg>
                </div>
            </section>

            {/* ========== STATS BAR ========== */}
            <section className="stats-bar">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-icon"><i className="fas fa-user-graduate"></i></div>
                            <div className="stat-number">15</div>
                            <div className="stat-suffix">Cr+</div>
                            <div className="stat-label">Students</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon"><i className="fas fa-book-open"></i></div>
                            <div className="stat-number">500</div>
                            <div className="stat-suffix">+</div>
                            <div className="stat-label">Courses</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon"><i className="fas fa-chalkboard-teacher"></i></div>
                            <div className="stat-number">10000</div>
                            <div className="stat-suffix">+</div>
                            <div className="stat-label">Expert Teachers</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon"><i className="fas fa-globe-asia"></i></div>
                            <div className="stat-number">100</div>
                            <div className="stat-suffix">+</div>
                            <div className="stat-label">Countries</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== COURSES SECTION ========== */}
            <section className="courses" id="courses">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">📚 Our Programs</span>
                        <h2 className="section-title">Explore Our <span className="gradient-text">Courses</span></h2>
                        <p className="section-subtitle">From foundational classes to competitive exams, we've got your learning journey covered.</p>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '40px' }}>Loading courses...</div>
                    ) : (
                        <div className="courses-grid">
                            {courses.map((course, index) => (
                                <div className="course-card" key={course._id || index}>
                                    <div className="course-card-glow"></div>
                                    <div className="course-icon" style={{ background: course.gradient }}>
                                        <i className={course.iconClass}></i>
                                    </div>
                                    <h3 className="course-title">{course.title}</h3>
                                    <p className="course-desc">{course.description}</p>
                                    <div className="course-meta">
                                        <span><i className="fas fa-video"></i> {course.stats?.videoCount || '500+ Videos'}</span>
                                        <span><i className="fas fa-star"></i> {course.stats?.feature || 'Premium'}</span>
                                    </div>
                                    <a href="#" className="course-link">Explore <i className="fas fa-arrow-right"></i></a>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* ========== FEATURES SECTION ========== */}
            <section className="features" id="features">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">✨ Why BYJU'S</span>
                        <h2 className="section-title">The <span className="gradient-text">BYJU'S Advantage</span></h2>
                        <p className="section-subtitle">Discover what makes millions of students choose BYJU'S for their learning journey.</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon-wrap">
                                <div className="feature-icon"><i className="fas fa-play-circle"></i></div>
                            </div>
                            <h3>Engaging Video Lessons</h3>
                            <p>Learn complex concepts through visually rich, cinematic-quality video lessons crafted by India's best educators.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon-wrap">
                                <div className="feature-icon"><i className="fas fa-brain"></i></div>
                            </div>
                            <h3>Personalized Learning</h3>
                            <p>Adaptive learning paths powered by AI that adjust to each student's pace and learning style.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon-wrap">
                                <div className="feature-icon"><i className="fas fa-satellite-dish"></i></div>
                            </div>
                            <h3>Live Classes</h3>
                            <p>Interact with top teachers in real-time. Ask doubts, participate in polls, and learn collaboratively.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon-wrap">
                                <div className="feature-icon"><i className="fas fa-clipboard-check"></i></div>
                            </div>
                            <h3>Tests & Assessments</h3>
                            <p>Regular quizzes, chapter tests, and full-length mock exams with detailed analytics and performance tracking.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon-wrap">
                                <div className="feature-icon"><i className="fas fa-headset"></i></div>
                            </div>
                            <h3>24/7 Doubt Resolution</h3>
                            <p>Get your doubts cleared instantly by expert mentors anytime, anywhere — no question left unanswered.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon-wrap">
                                <div className="feature-icon"><i className="fas fa-mobile-alt"></i></div>
                            </div>
                            <h3>Learn Anywhere</h3>
                            <p>Download lessons for offline learning. Study on your phone, tablet, or laptop — wherever you are.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== CTA / APP DOWNLOAD SECTION ========== */}
            <section className="cta-section" id="download">
                <div className="container">
                    <div className="cta-card">
                        <div className="cta-bg-elements">
                            <div className="cta-circle cta-circle-1"></div>
                            <div className="cta-circle cta-circle-2"></div>
                            <div className="cta-circle cta-circle-3"></div>
                        </div>
                        <div className="cta-content">
                            <h2>Start Your Learning Journey Today</h2>
                            <p>Download the BYJU'S app and get access to free classes, video lessons, and daily practice tests.</p>
                            <div className="cta-buttons">
                                <a href="#" className="store-btn">
                                    <i className="fab fa-google-play"></i>
                                    <div>
                                        <small>GET IT ON</small>
                                        <strong>Google Play</strong>
                                    </div>
                                </a>
                                <a href="#" className="store-btn">
                                    <i className="fab fa-apple"></i>
                                    <div>
                                        <small>Download on the</small>
                                        <strong>App Store</strong>
                                    </div>
                                </a>
                            </div>
                            <div className="cta-stats">
                                <div className="cta-stat">
                                    <strong>4.6★</strong>
                                    <span>App Rating</span>
                                </div>
                                <div className="cta-stat-divider"></div>
                                <div className="cta-stat">
                                    <strong>10Cr+</strong>
                                    <span>Downloads</span>
                                </div>
                                <div className="cta-stat-divider"></div>
                                <div className="cta-stat">
                                    <strong>#1</strong>
                                    <span>Education App</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== CONTACT / NEWSLETTER ========== */}
            <section className="contact-section" id="contact">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">📧 Stay Updated</span>
                        <h2 className="section-title">Get <span className="gradient-text">Free Resources</span></h2>
                        <p className="section-subtitle">Subscribe to get free study material, exam tips, and exclusive offers delivered to your inbox.</p>
                    </div>
                    <div className="newsletter-form">
                        <form id="newsletterForm" onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }}>
                            <div className="form-group">
                                <input type="email" placeholder="Enter your email address" required />
                                <button type="submit" className="btn btn-primary">
                                    Subscribe <i className="fas fa-paper-plane"></i>
                                </button>
                            </div>
                            <p className="form-note">Join 50 lakh+ students. No spam, unsubscribe anytime.</p>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;


import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';

import {
  FaLaptopCode,
  FaMobileAlt,
  FaDatabase,
  FaPalette,
  FaArrowRight,
  FaGraduationCap,
  FaUsers,
  FaCertificate,
  FaPlayCircle,
  FaCheckCircle,
  FaRocket,
} from 'react-icons/fa';

const categories = [
  {
    name: 'Web Development',
    description: 'Master HTML, CSS, JavaScript, React and Node.js.',
    icon: <FaLaptopCode />,
    number: '01',
    color: 'blue',
  },
  {
    name: 'Mobile Development',
    description: 'Create modern Android and iOS applications.',
    icon: <FaMobileAlt />,
    number: '02',
    color: 'purple',
  },
  {
    name: 'Database Development',
    description: 'Understand MySQL and professional database design.',
    icon: <FaDatabase />,
    number: '03',
    color: 'green',
  },
  {
    name: 'UI/UX Design',
    description: 'Design beautiful and user-friendly experiences.',
    icon: <FaPalette />,
    number: '04',
    color: 'orange',
  },
];

const features = [
  {
    icon: <FaGraduationCap />,
    title: 'Expert Learning Paths',
    description:
      'Follow structured learning paths designed to help you build practical skills.',
  },
  {
    icon: <FaUsers />,
    title: 'Learn at Your Pace',
    description:
      'Study at your own speed and continue learning whenever it suits you.',
  },
  {
    icon: <FaCertificate />,
    title: 'Earn Certificates',
    description:
      'Complete your courses and demonstrate your achievements with certificates.',
  },
];

function Home() {
  return (
    <main className="home-page">
      {/* NAVIGATION */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="home-hero-glow home-glow-one" />
        <div className="home-hero-glow home-glow-two" />

        <div className="home-container home-hero-grid">
          <div className="home-hero-content">
            <span className="home-eyebrow">
              <FaRocket /> YOUR FUTURE STARTS HERE
            </span>

            <h1>
              Learn Today.
              <span>Build Tomorrow.</span>
            </h1>

            <p className="home-hero-description">
              Develop real-world technology skills through practical online
              courses. Learn programming, web development, mobile applications
              and more.
            </p>

            <div className="home-hero-actions">
              <Link to="/courses" className="home-primary-button">
                Explore Courses <FaArrowRight />
              </Link>

              <Link to="/register" className="home-secondary-button">
                Join for Free
              </Link>
            </div>

            <div className="home-trust-points">
              <span>
                <FaCheckCircle /> Learn at your pace
              </span>

              <span>
                <FaCheckCircle /> Practical lessons
              </span>
            </div>

            <div className="home-stats">
              <div>
                <strong>24/7</strong>
                <span>Learning access</span>
              </div>

              <div>
                <strong>100%</strong>
                <span>Online learning</span>
              </div>

              <div>
                <strong>Free</strong>
                <span>Account creation</span>
              </div>
            </div>
          </div>

          <div className="home-hero-visual">
            <div className="home-image-frame">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200"
                alt="Students learning online with computers"
              />
            </div>

            <div className="home-floating-card home-floating-top">
              <span className="home-floating-icon">
                <FaGraduationCap />
              </span>

              <div>
                <strong>Learn new skills</strong>
                <small>Build your future</small>
              </div>
            </div>

            <div className="home-floating-card home-floating-bottom">
              <FaPlayCircle className="home-play-icon" />

              <div>
                <strong>Learn Anywhere</strong>
                <small>Your learning journey</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="about" className="home-section home-features-section">
        <div className="home-container">
          <div className="home-section-heading">
            <span className="home-section-label">WHY CHOOSE US</span>

            <h2>A Better Way to Learn</h2>

            <p>
              Everything you need to grow your skills and move forward.
            </p>
          </div>

          <div className="home-feature-grid">
            {features.map((feature, index) => (
              <article className="home-feature-card" key={feature.title}>
                <span className="home-feature-number">
                  0{index + 1}
                </span>

                <div className="home-feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <span className="home-feature-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section
        id="categories"
        className="home-section home-categories-section"
      >
        <div className="home-container">
          <div className="home-section-heading">
            <span className="home-section-label">
              EXPLORE OUR ACADEMY
            </span>

            <h2>Choose Your Learning Path</h2>

            <p>
              Discover a subject that inspires you and start building skills.
            </p>
          </div>

          <div className="home-category-grid">
            {categories.map((category) => (
              <Link
                to="/courses"
                className={`home-category-card category-${category.color}`}
                key={category.name}
              >
                <div className="home-category-top">
                  <span className="home-category-icon">
                    {category.icon}
                  </span>

                  <span className="home-category-number">
                    {category.number}
                  </span>
                </div>

                <h3>{category.name}</h3>

                <p>{category.description}</p>

                <span className="home-category-link">
                  Explore courses <FaArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta-section">
        <div className="home-container home-cta-content">
          <span className="home-section-label">
            TAKE THE NEXT STEP
          </span>

          <h2>Ready to Build Your Future?</h2>

          <p>
            Start learning today. Create your free account and take the first
            step toward your technology goals.
          </p>

          <Link to="/register" className="home-cta-button">
            Create Your Free Account <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="home-container">
          <div className="home-footer-grid">
            <div className="home-footer-brand">
              <Link to="/" className="home-logo">
                <span className="home-logo-icon">
                  <FaGraduationCap />
                </span>

                <span>
                  Online<span className="home-logo-accent">Academy</span>
                </span>
              </Link>

              <p>
                Learn practical technology skills, develop your abilities
                and build a brighter future through online education.
              </p>
            </div>

            <div>
              <h3>Quick Links</h3>
              <Link to="/">Home</Link>
              <Link to="/courses">Courses</Link>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </div>

            <div>
              <h3>Learning</h3>
              <a href="#categories">Web Development</a>
              <a href="#categories">Mobile Development</a>
              <a href="#categories">Database Development</a>
              <a href="#categories">UI/UX Design</a>
            </div>

            <div>
              <h3>Contact</h3>
              <p>Online Course Academy Support</p>

              <a href="mailto:support@onlineacademy.com">
                support@onlineacademy.com
              </a>
            </div>
          </div>

          <div className="home-footer-bottom">
            <span>
              © {new Date().getFullYear()} Online Course Academy.
            </span>

            <span>Learn. Practice. Grow.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Home;

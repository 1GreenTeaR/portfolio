import React, { useEffect, useRef } from "react";
import "./About.css";

const About: React.FC = () => {
  const aboutRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about" ref={aboutRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know me better</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <div className="about-card">
              <h3>Who Am I?</h3>
              <p>
                I'm a self-taught developer who enjoys building things people
                can actually use. I work with modern web technologies and keep
                sharpening my craft.
              </p>
            </div>

            <div className="about-card">
              <h3>What I've Built</h3>
              <p>
                From JavaScript games to React apps, the projects here show how
                I approach design, logic, and polish. I like picking up new
                tools and solving problems that need a bit of both.
              </p>
            </div>

            <div className="about-card">
              <h3>What's Next?</h3>
              <p>
                I'm looking to join a team where I can ship useful work and keep
                growing as a developer. If you're hiring, let's connect.
              </p>
            </div>
          </div>

          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-number">4+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2+</div>
              <div className="stat-label">Years Building</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Passion Driven</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

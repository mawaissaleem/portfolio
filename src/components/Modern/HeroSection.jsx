import React from 'react';
import styles from './Modern.module.css';

function HeroSection({ data }) {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          {data.profile.name}
        </h1>
        <div className={styles.heroTagline}>
          &gt; {data.profile.tagline}
        </div>
        <p className={styles.heroBio}>
          {data.profile.bio}
        </p>
        <div className={styles.heroButtons}>
          <button 
            onClick={() => scrollToSection('projects')}
            className={styles.btnPrimary}
          >
            View Projects
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className={styles.btnSecondary}
          >
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
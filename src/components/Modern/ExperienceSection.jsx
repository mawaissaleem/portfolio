import React from 'react';
import styles from './Modern.module.css';

function ExperienceSection({ experience }) {
  return (
    <div id="experience" className={styles.section}>
      <div className={styles.sectionContent}>
        <h2 className={styles.sectionTitle}>Experience</h2>
        <div className={styles.experienceList}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.experienceCard}>
              <div className={styles.experienceHeader}>
                <div>
                  <div className={styles.experienceTitle}>
                    {exp.title}
                  </div>
                  <div className={styles.experienceOrg}>
                    {exp.organization} • {exp.location}
                  </div>
                </div>
                <div className={styles.experienceDate}>
                  {exp.when}
                </div>
              </div>
              <ul className={styles.experienceBullets}>
                {exp.bullets.map((bullet, j) => (
                  <li key={j}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ExperienceSection;
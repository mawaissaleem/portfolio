import React from 'react';
import styles from './Modern.module.css';

function SkillsSection({ skills }) {
  return (
    <div className={styles.sectionAlt}>
      <div className={styles.sectionContent}>
        <h2 className={styles.sectionTitle}>Tech Stack</h2>
        <div className={styles.skillsGrid}>
          {Object.entries(skills).map(([category, skillList], i) => (
            <div key={i} className={styles.skillCard}>
              <h3 className={styles.skillCategory}>{category}</h3>
              <div className={styles.skillTags}>
                {skillList.map((skill, j) => (
                  <span key={j} className={styles.skillTag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkillsSection;
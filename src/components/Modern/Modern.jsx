import React from 'react';
import HeroSection from './HeroSection';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';
import SkillsSection from './SkillsSection';
import ContactSection from './ContactSection';
import styles from './Modern.module.css';

function Modern({ data }) {
  return (
    <div className={styles.container}>
      <HeroSection data={data} />
      <ExperienceSection experience={data.experience} />
      <ProjectsSection projects={data.projects} />
      <SkillsSection skills={data.skills} />
      <ContactSection profile={data.profile} />
      
      {/* Footer */}
      <div className={styles.footer}>
        <p>Designed & Built by {data.profile.name} | © 2025</p>
        <p className={styles.footerCode}>console.log("Thanks for visiting! 🚀")</p>
      </div>
    </div>
  );
}

export default Modern;
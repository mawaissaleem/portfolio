import React from 'react';
import styles from './Modern.module.css';

function ContactSection({ profile }) {
  return (
    <div id="contact" className={styles.contactSection}>
      <h2 className={styles.sectionTitle}>Let's Connect</h2>
      <p className={styles.contactText}>
        Always open to discussing robotics, AI projects, or potential collaborations!
      </p>
      <button 
        onClick={() => window.location.href = `mailto:${profile.email}`}
        className={styles.btnPrimary}
      >
        Send Email
      </button>
      <div className={styles.contactInfo}>
        <p>📧 {profile.email}</p>
        <p>📱 {profile.phone}</p>
        <p>📍 {profile.location}</p>
      </div>
    </div>
  );
}

export default ContactSection;
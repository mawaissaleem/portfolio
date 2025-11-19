import React, { useState, useRef, useEffect } from 'react';
import { useCaretBlink } from './useCaretBlink';
import { HELP_TEXT, WELCOME_MESSAGE, COMMAND_NOT_FOUND } from '../../constants/terminalCommands';
import styles from './Terminal.module.css';

function Terminal({ data }) {
  const [history, setHistory] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const outRef = useRef(null);
  const inputRef = useRef(null);
  const caretOn = useCaretBlink();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    outRef.current?.scrollTo({ 
      top: outRef.current.scrollHeight, 
      behavior: "smooth" 
    });
  }, [history]);

  const push = (line) => {
    setHistory(prev => [...prev, line]);
  };

  const runCommand = (cmd) => {
    const c = cmd.trim().toLowerCase();
    if (!c) return;
    push(`> ${cmd}`);
    
    switch (c) {
      case "help":
        HELP_TEXT.forEach(line => push(line));
        break;
        
      case "about":
        push(`${data.profile.name} — ${data.profile.title}`);
        push(data.profile.bio);
        break;
        
      case "education":
        data.education.forEach(e => 
          push(`${e.when} | ${e.institution} — ${e.degree}\n  ${e.details} — GPA ${e.gpa}`)
        );
        break;
        
      case "experience":
        data.experience.forEach(e =>
          push(`${e.when} | ${e.title} @ ${e.organization}\n  - ${e.bullets.join("\n  - ")}`)
        );
        break;
        
      case "research":
        push(`${data.research.title}`);
        push(`${data.research.summary}`);
        push(`Status: ${data.research.status} in ${data.research.journal}`);
        break;
        
      case "projects":
        data.projects.forEach((p, i) => 
          push(`${i + 1}. ${p.icon} ${p.name} — ${p.description}`)
        );
        break;
        
      case "skills":
        Object.entries(data.skills).forEach(([category, skills]) => {
          push(`\n${category}:`);
          push(`  ${skills.join(", ")}`);
        });
        break;
        
      case "certs":
      case "certifications":
        data.certifications.forEach(c => 
          push(`- ${c.name} — ${c.provider}`)
        );
        break;
        
      case "contact":
        push(`Email: ${data.profile.email}`);
        push(`Phone: ${data.profile.phone}`);
        push(`Location: ${data.profile.location}`);
        break;
        
      case "clear":
        setHistory([]);
        break;
        
      default:
        push(COMMAND_NOT_FOUND(cmd));
        break;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = input;
      setInput("");
      runCommand(cmd);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.buttons}>
          <span className={`${styles.button} ${styles.red}`}></span>
          <span className={`${styles.button} ${styles.yellow}`}></span>
          <span className={`${styles.button} ${styles.green}`}></span>
        </div>
        <div className={styles.title}>
          ~/{data.profile.name.replace(/\s+/g, '').toLowerCase()} — terminal
        </div>
      </div>

      <div ref={outRef} className={styles.output}>
        {history.map((line, i) => (
          <pre key={i} className={styles.line}>
            {line}
          </pre>
        ))}
      </div>

      <div className={styles.inputRow}>
        <span className={styles.prompt}>$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className={styles.input}
          autoComplete="off"
          spellCheck={false}
        />
        <span className={styles.caret}>{caretOn ? "█" : " "}</span>
      </div>

      <div className={styles.footer}>
        Tip: try <code>help</code>, <code>projects</code>, or <code>contact</code>
      </div>
    </div>
  );
}

export default Terminal;
import { useState } from 'react';
import Icon from '../Icon';
import { asset, devicon } from '../../data/portfolioData';
import s from './Cards.module.css';

function Cards({ data }) {
  const { profile, links, whatIDo, projects, experience, education, thesis, stack, certifications } = data;
  const featured = projects.filter(p => p.featured);
  const [i, setI] = useState(0);
  const p = featured[i];
  const step = (d) => setI((i + d + featured.length) % featured.length);
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className={s.page}>
      <div className={s.r1}>
        <section className={s.hero}>
          <span className={s.badge}><i />{profile.status}</span>
          <h1>{profile.shortName}</h1>
          <div className={s.role}>{profile.title}</div>
          <p>{profile.bio}</p>
          <div className={s.mini}>
            {stack.slice(0, 5).map(t => (
              <span key={t.name}><img src={devicon(t.icon)} alt="" className={t.invert ? s.invert : undefined} />{t.name}</span>
            ))}
          </div>
        </section>

        <div className={`${s.card} ${s.show}`}>
          <nav className={s.nav}>
            <b>{profile.shortName.split(' ')[0].toUpperCase()}</b>
            <span>
              <a href="#work">Work</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a className={`${s.btn} ${s.sm}`} href={asset(profile.cv)} target="_blank" rel="noreferrer">CV <Icon name="download" size={14} /></a>
            </span>
          </nav>
          <div className={s.in}>
            <div>
              <p>Building software that is fast, local-first and built to last.</p>
              <p>Applying machine learning and robotics to real problems, from simulation to the shop floor.</p>
              <a className={s.btn} href="#work">View my work →</a>
            </div>
            <img className={s.portrait} src={asset(profile.photo)} alt={profile.name} />
          </div>
        </div>
      </div>

      <div className={s.r2}>
        <section className={s.card} id="about">
          <h3>What I Do</h3>
          <div className={s.do}>
            {whatIDo.map(w => (
              <div key={w.title}><Icon name={w.icon} size={28} strokeWidth={1.6} /><b>{w.title}</b><small>{w.text}</small></div>
            ))}
          </div>
        </section>

        <section className={`${s.card} ${s.fp}`} id="work" aria-roledescription="carousel">
          <div className={s.fpHead}>
            <div><span className={s.lbl}>Featured project</span><h3>{p.name}</h3></div>
            <div className={s.arrows}>
              <button onClick={() => step(-1)} aria-label="Previous project">‹</button>
              <button onClick={() => step(1)} aria-label="Next project">›</button>
            </div>
          </div>
          <div className={s.count}>{pad(i + 1)} / {pad(featured.length)}</div>
          <div className={s.fpBody}>
            <img src={asset(p.image)} alt={`${p.name} screenshot`} />
            <div>
              <p>{p.description}</p>
              <ul>{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>
              <a className={`${s.btn} ${s.sm}`} href={p.repo} target="_blank" rel="noreferrer">View on GitHub →</a>
            </div>
          </div>
        </section>

        <section className={s.card} id="skills">
          <h3>Tech Stack</h3>
          <div className={s.grid}>
            {stack.map(t => (
              <div key={t.name}><img src={devicon(t.icon)} alt="" className={t.invert ? s.invert : undefined} />{t.name}</div>
            ))}
          </div>
        </section>
      </div>

      <div className={s.r3}>
        <div className={s.col}>
          <section className={s.card}>
            <h3>Experience</h3>
            {experience.map(e => (
              <div key={e.title} className={s.row}><div><b>{e.title}</b><small>{e.org} · {e.detail}</small></div><span>{e.when}</span></div>
            ))}
          </section>
          <section className={s.card}>
            <h3>Education</h3>
            {education.map(e => (
              <div key={e.degree} className={s.row}><div><b>{e.degree}</b><small>{e.org} · {e.detail}</small></div><span>{e.when}</span></div>
            ))}
          </section>
        </div>

        <section className={s.card}>
          <h3>More Projects</h3>
          {projects.filter(x => !x.featured).map(x => (
            <div key={x.name} className={s.proj}>
              <span className={s.pIco}><Icon name={x.icon} size={18} /></span>
              <div>{x.repo ? <a href={x.repo} target="_blank" rel="noreferrer"><b>{x.name}</b></a> : <b>{x.name}</b>}<small>{x.description}</small></div>
            </div>
          ))}
          <div className={s.thesis}>
            <span className={s.lbl}>Master's thesis</span>
            <b>{thesis.title}</b>
            <small><em>{thesis.metric}</em> {thesis.metricLabel}</small>
          </div>
        </section>

        <section className={s.card}>
          <h3>Certifications</h3>
          {certifications.map(c => (
            <a key={c.name} className={s.cert} href={c.link} target="_blank" rel="noreferrer">
              <Icon name="award" size={18} /><div><b>{c.name}</b><small>{c.provider}</small></div><Icon name="arrow" size={14} />
            </a>
          ))}
        </section>
      </div>

      <div className={s.r4}>
        <section className={`${s.card} ${s.connect}`} id="contact">
          <div>
            <h3>Let's Connect</h3>
            <p>Open to new roles, research collaborations and interesting projects. Based in {profile.location}.</p>
            <a className={s.btn} href={`mailto:${profile.email}`}>Send an email →</a>
          </div>
          <div className={s.links}>
            <a href={`mailto:${profile.email}`}><Icon name="mail" />{profile.email}</a>
            <a href={links.github} target="_blank" rel="noreferrer"><Icon name="github" />github.com/mawaissaleem</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" />LinkedIn</a>
            <a href={asset(profile.cv)} target="_blank" rel="noreferrer"><Icon name="download" />Download CV (PDF)</a>
          </div>
        </section>
        <section className={`${s.card} ${s.cta}`}>
          <h2>Let's build something<br />that <em>actually works.</em></h2>
          <small>© {new Date().getFullYear()} {profile.name}</small>
          <span className={s.mono}>{profile.initials}</span>
        </section>
      </div>
    </div>
  );
}

export default Cards;

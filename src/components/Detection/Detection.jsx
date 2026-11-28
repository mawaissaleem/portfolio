import { useRef, useState } from 'react';
import Icon from '../Icon';
import { asset } from '../../data/portfolioData';
import s from './Detection.module.css';

// One class colour per project category, the way a labelling tool colours its classes.
const CATEGORIES = [
  { id: 'robotics', label: 'Robotics', color: 'blue' },
  { id: 'ml', label: 'ML & AI', color: 'magenta' },
  { id: 'tools', label: 'Local-first tools', color: 'teal' },
  { id: 'simulation', label: 'Simulation', color: 'amber' }
];
const cat = (id) => CATEGORIES.find(c => c.id === id) ?? CATEGORIES[0];
const k = (color) => ({ '--k': `var(--${color})` });

// A word in the headline wrapped in a detection box with a class label.
const Det = ({ color, label, children }) => (
  <span className={s.det} style={k(color)}><i aria-hidden="true">{label}</i>{children}</span>
);

function Detection({ data }) {
  const { profile, links, projects, experience, education, skills, certifications } = data;
  const [filter, setFilter] = useState('all');
  const [frame, setFrame] = useState(0);
  const strip = useRef(null);

  const order = (p) => CATEGORIES.findIndex(c => c.id === p.category);
  const shown = projects.filter(p => filter === 'all' || p.category === filter).sort((a, b) => order(a) - order(b));
  const step = () => (strip.current?.firstElementChild?.offsetWidth ?? 400) + 28;
  const scrollBy = (dir) => strip.current?.scrollBy({ left: dir * step(), behavior: 'smooth' });
  const onScroll = () => setFrame(Math.round(strip.current.scrollLeft / step()));
  const pick = (id) => { setFilter(id); setFrame(0); strip.current?.scrollTo({ left: 0 }); };
  const isSpec = (c) => c.name.endsWith('Specialization');

  return (
    <div className={s.page}>
      <header className={s.nav}>
        <b>{profile.shortName}</b>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className={`${s.pill} ${s.solid}`} href={asset(profile.cv)} target="_blank" rel="noreferrer">Resume</a>
      </header>

      <section className={s.hero}>
        <div className={`${s.c} ${s.heroWrap}`}>
          <div>
            <p className={s.kicker}>{profile.name}, robotics &amp; ML engineer in {profile.location}</p>
            <h1>
              <Det color="blue" label="robot 0.97">Robots</Det> and tools that{' '}
              <Det color="magenta" label="perceive 0.99">see,</Det>{' '}
              <Det color="amber" label="plan 0.94">plan</Det> and act.
            </h1>
            <p className={s.lede}>
              I build autonomy and simulation systems at NASTP, and local-first software that runs on your own
              machine: from ROS robots and reinforcement learning to fast desktop tools.
            </p>
            <div className={s.ctas}>
              <a className={`${s.pill} ${s.solid}`} href="#projects">See projects</a>
              <a className={`${s.pill} ${s.ghost}`} href={asset(profile.cv)} target="_blank" rel="noreferrer">Open resume</a>
            </div>
          </div>
          <figure className={s.portrait}>
            <i aria-hidden="true">person 0.99</i>
            <img src={asset(profile.photo)} alt={profile.name} />
            <span className={s.face} aria-hidden="true"><i>face 0.98</i></span>
            <figcaption>5 objects detected · 12 ms · {profile.location}</figcaption>
          </figure>
        </div>
        <a className={s.hint} href="#about">Scroll to run inference</a>
      </section>

      <section id="about" className={s.sec}>
        <div className={`${s.c} ${s.about}`}>
          <h2 className={s.t}>About</h2>
          <div>
            <p className={s.big}>{profile.statement}</p>
            {profile.about.map(p => <p key={p.slice(0, 20)} className={s.para}>{p}</p>)}
            <dl className={s.spec}>
              <div><dt>Full name</dt><dd>{profile.name}</dd></div>
              <div><dt>Based in</dt><dd>{profile.location}</dd></div>
              <div><dt>Languages</dt><dd>{profile.languages}</dd></div>
              <div><dt>Email</dt><dd>{profile.email}</dd></div>
            </dl>
            <div className={s.socials}>
              <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={20} /></a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={20} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" size={20} /></a>
              <a href={asset(profile.cv)} target="_blank" rel="noreferrer" aria-label="Download CV"><Icon name="download" size={20} /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className={s.sec}>
        <div className={s.c}>
          <h2 className={s.t}>Skills</h2>
          <p className={s.intro}>Grouped like a labelling tool groups classes: one colour per field.</p>
          <div className={s.skills}>
            {skills.map(g => (
              <div key={g.group} className={s.sg} style={k(g.color)}>
                <h3>{g.group}</h3>
                <ul className={s.chips}>{g.items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className={s.sec}>
        <div className={s.c}>
          <h2 className={s.t}>Experience</h2>
          <ol className={s.tl}>
            {experience.map((e, i) => (
              <li key={e.title} className={`${s.ti} ${i === 0 ? s.lit : ''}`}>
                <time>{e.period}</time>
                <div>
                  <h3>{e.title}</h3>
                  <p className={s.org}>{e.orgFull}</p>
                  <p className={s.para}>{e.summary}</p>
                  <div className={s.tags}>{e.tags.map(t => <span key={t}>{t}</span>)}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.sec}>
        <div className={s.c}>
          <h2 className={s.t}>Education</h2>
          <div className={s.edus}>
            {education.map(e => (
              <article key={e.degree} className={s.edu}>
                <time>{e.when.replace('—', 'to')}</time>
                <h3>{e.degree}</h3>
                <p>{e.orgFull}</p>
                <span>{e.note}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={s.sec}>
        <div className={s.c}>
          <h2 className={s.t}>Certifications<sup>{certifications.length}</sup></h2>
          <p className={s.intro}>
            {certifications.filter(isSpec).length} Coursera specializations across vision, reinforcement learning and deep learning.
          </p>
          <ul className={s.certs}>
            {certifications.map(c => (
              <li key={c.name} style={k(isSpec(c) ? 'magenta' : 'grey')}>
                <a href={c.link} target="_blank" rel="noreferrer">
                  <b>{c.name.replace(/ Specialization$/, '')}</b><small>{c.provider}</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="projects" className={`${s.sec} ${s.work}`}>
        <div className={s.c}>
          <div className={s.head}>
            <div>
              <h2 className={s.t}>Projects</h2>
              <p className={s.intro}>Hover a card to run detection. Click to open the code.</p>
            </div>
            <div className={s.arrows}>
              <button onClick={() => scrollBy(-1)} aria-label="Previous project">←</button>
              <button onClick={() => scrollBy(1)} aria-label="Next project">→</button>
            </div>
          </div>
          <div className={s.filters} role="group" aria-label="Filter projects">
            <button className={filter === 'all' ? s.on : undefined} aria-pressed={filter === 'all'} onClick={() => pick('all')}>All</button>
            {CATEGORIES.map(c => (
              <button key={c.id} style={k(c.color)} className={filter === c.id ? s.on : undefined}
                aria-pressed={filter === c.id} onClick={() => pick(c.id)}>{c.label}</button>
            ))}
          </div>
        </div>
        <div className={s.strip} ref={strip} onScroll={onScroll}>
          {shown.map(p => {
            const c = cat(p.category);
            const Tag = p.repo ? 'a' : 'article';
            return (
              <Tag key={p.name} className={s.card} style={k(c.color)}
                {...(p.repo ? { href: p.repo, target: '_blank', rel: 'noreferrer' } : {})}>
                <div className={s.media}>
                  <i aria-hidden="true">{c.id} 0.98</i>
                  {p.image
                    ? <img src={asset(p.image)} alt="" loading="lazy" />
                    : <span className={s.placeholder}><Icon name={p.icon} size={44} /></span>}
                </div>
                <div className={s.cb}>
                  <span className={s.cls}>{c.label}</span>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className={s.tags}>{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                </div>
              </Tag>
            );
          })}
        </div>
        <div className={s.c}>
          <div className={s.foot}>
            <span>Frame {String(Math.min(frame + 1, shown.length)).padStart(2, '0')} of {String(shown.length).padStart(2, '0')}</span>
            <div className={s.bar}><i style={{ width: `${((Math.min(frame + 1, shown.length)) / shown.length) * 100}%` }} /></div>
            <span>drag or use arrows</span>
          </div>
        </div>
      </section>

      <section id="contact" className={s.sec}>
        <div className={s.c}>
          <h2 className={s.ct}>Let's build something.</h2>
          <p className={s.intro}>Open to robotics, ML and software roles, and research collaborations. I usually reply within a day.</p>
          <div className={s.row}>
            <a className={`${s.pill} ${s.solid}`} href={`mailto:${profile.email}`}>Email me</a>
            <a className={`${s.pill} ${s.ghost}`} href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className={`${s.pill} ${s.ghost}`} href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className={`${s.pill} ${s.ghost}`} href={asset(profile.cv)} target="_blank" rel="noreferrer">Download CV</a>
          </div>
        </div>
      </section>

      <footer className={s.footer}>
        <div className={s.c}><span>© {new Date().getFullYear()} {profile.name}</span><span>Built local-first. No trackers.</span></div>
      </footer>
    </div>
  );
}

export default Detection;

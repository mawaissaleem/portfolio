import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Icon from '../Icon';
import { asset } from '../../data/portfolioData';
import s from './Detection.module.css';

gsap.registerPlugin(ScrollTrigger);

// One class colour per project category, the way a labelling tool colours its classes.
const CATEGORIES = [
  { id: 'robotics', label: 'Robotics', color: 'blue' },
  { id: 'ml', label: 'ML & AI', color: 'magenta' },
  { id: 'tools', label: 'Local-first tools', color: 'teal' },
  { id: 'simulation', label: 'Simulation', color: 'amber' }
];
const cat = (id) => CATEGORIES.find(c => c.id === id) ?? CATEGORIES[0];
const k = (color) => ({ '--k': `var(--${color})` });

// Frame + class label of one detection box. The scroll animation draws the frame and counts the confidence up.
const Box = ({ name, conf }) => (
  <>
    <span className={s.frame} data-frame aria-hidden="true" />
    <i className={s.label} data-label aria-hidden="true">{name} <b data-conf={conf}>{conf.toFixed(2)}</b></i>
  </>
);

// A word in the headline wrapped in a detection box.
const Det = ({ color, name, conf, children }) => (
  <span className={s.det} style={k(color)} data-box><Box name={name} conf={conf} />{children}</span>
);

const pad2 = (n) => String(n).padStart(2, '0');

function Detection({ data }) {
  const { profile, links, projects, experience, education, skills, certifications } = data;
  const [filter, setFilter] = useState('all');
  const root = useRef(null);
  const viewport = useRef(null);
  const stripST = useRef(null);
  const frameNow = useRef(null);
  const bar = useRef(null);

  const order = (p) => CATEGORIES.findIndex(c => c.id === p.category);
  const shown = projects.filter(p => filter === 'all' || p.category === filter).sort((a, b) => order(a) - order(b));
  const isSpec = (c) => c.name.endsWith('Specialization');

  // Frame counter and progress bar under the project strip, written directly so scrolling doesn't re-render the page.
  const updateFrames = (p) => {
    const n = viewport.current?.querySelectorAll('[data-card]').length ?? 0;
    if (frameNow.current) frameNow.current.textContent = pad2(n ? Math.round(p * (n - 1)) + 1 : 0);
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  };
  const step = () => (viewport.current?.querySelector('[data-card]')?.offsetWidth ?? 400) + 28;
  // Pinned: vertical scroll drives the strip 1:1, so the arrows scroll the page. Otherwise the strip scrolls itself.
  const scrollBy = (dir) => stripST.current
    ? window.scrollBy({ top: dir * step(), behavior: 'smooth' })
    : viewport.current?.scrollBy({ left: dir * step(), behavior: 'smooth' });
  const onScroll = () => {
    if (stripST.current) return;
    const v = viewport.current, max = v.scrollWidth - v.clientWidth;
    updateFrames(max > 0 ? v.scrollLeft / max : 0);
  };

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    const conds = { desktop: '(min-width: 861px)', motion: '(prefers-reduced-motion: no-preference)' };
    mm.add(conds, ({ conditions: { desktop, motion } }) => {
      if (!motion) return; // reduced motion: everything stays in its final, fully drawn state

      // Hero: the page "runs detection" as you scroll. Pinned on desktop, plays once on phones.
      const hero = root.current.querySelector('[data-hero]');
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: desktop
          ? { trigger: hero, start: 'top 64px', end: '+=120%', pin: true, scrub: 0.6 }
          : { trigger: hero, start: 'top 80%', toggleActions: 'play none none none' }
      });
      tl.to('[data-hint]', { opacity: 0, duration: 0.15 }, 0)
        .fromTo('[data-scan]', { top: '0%', opacity: 0 }, { top: '100%', duration: 1.3, ease: 'power1.inOut' }, 0)
        .to('[data-scan]', { opacity: 1, duration: 0.05 }, 0)
        .to('[data-scan]', { opacity: 0, duration: 0.1 }, 1.3);
      gsap.utils.toArray('[data-box]').forEach((box, i) => {
        const at = 0.3 + i * 0.22;
        const confEl = box.querySelector('[data-conf]');
        const conf = parseFloat(confEl.dataset.conf);
        const p = { v: 0 };
        tl.fromTo(box.querySelector('[data-frame]'), { clipPath: 'inset(0% 100% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.35, ease: 'power2.out' }, at)
          .fromTo(box.querySelector('[data-label]'), { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.15, ease: 'power2.out' }, at + 0.1)
          .fromTo(p, { v: 0 }, { v: 1, duration: 0.45, onUpdate: () => { confEl.textContent = (conf * p.v).toFixed(2); } }, at);
      });
      tl.fromTo('[data-photo]', { filter: 'grayscale(1) contrast(1.05)' }, { filter: 'grayscale(0) contrast(1)', duration: 0.4 }, 1.0)
        .fromTo('[data-readout]', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.25 }, 1.4)
        .to({}, { duration: 0.3 }); // short hold before the pin releases
      if (!desktop) tl.timeScale(1.4);

      // Experience: the timeline line draws as you scroll and each dot lights up as it passes.
      const items = gsap.utils.toArray('[data-ti]');
      items.forEach(it => it.classList.remove(s.lit));
      gsap.fromTo('[data-fill]', { scaleY: 0 }, { scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '[data-tl]', start: 'top 65%', end: 'bottom 65%', scrub: 0.5 } });
      items.forEach(it => ScrollTrigger.create({
        trigger: it, start: 'top 65%',
        onEnter: () => it.classList.add(s.lit),
        onLeaveBack: () => it.classList.remove(s.lit)
      }));

      // Projects: on desktop the section pins and vertical scroll slides the strip sideways.
      const pinEl = root.current.querySelector('[data-pin]');
      if (desktop) {
        pinEl.parentElement.classList.add(s.pinned); // before measuring: pinned cards are sized to the screen height
        const strip = viewport.current.firstElementChild;
        const dist = () => Math.max(0, strip.scrollWidth - viewport.current.clientWidth);
        const tween = gsap.to(strip, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: {
            // too tall for the screen: pin by the bottom edge so the cards and counter stay visible
            trigger: pinEl, start: () => (pinEl.offsetHeight > innerHeight - 72 ? 'bottom bottom' : 'top 72px'), end: () => '+=' + dist(),
            pin: true, scrub: 0.6, invalidateOnRefresh: true,
            onUpdate: (self) => updateFrames(self.progress)
          }
        });
        stripST.current = tween.scrollTrigger;
      }
      return () => {
        items.forEach(it => it.classList.add(s.lit));
        stripST.current = null;
        pinEl.parentElement.classList.remove(s.pinned);
      };
    });
    // Layout settles after web fonts and images: re-measure once.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => { mm.revert(); window.removeEventListener('load', refresh); };
  }, []);

  // A new filter changes the strip width: re-measure, go back to the first card, fade the cards in.
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; updateFrames(0); return; }
    viewport.current.scrollLeft = 0;
    ScrollTrigger.refresh();
    if (stripST.current) window.scrollTo({ top: stripST.current.start, behavior: 'instant' });
    updateFrames(0);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(viewport.current.querySelectorAll('[data-card]'), { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: 'power2.out', clearProps: 'opacity,transform' });
    }
  }, [filter]);

  return (
    <div className={s.page} ref={root}>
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

      <section className={s.hero} data-hero>
        <span className={s.scan} data-scan aria-hidden="true" />
        <div className={`${s.c} ${s.heroWrap}`}>
          <div>
            <p className={s.kicker}>{profile.name}, robotics &amp; ML engineer in {profile.location}</p>
            <h1>
              <Det color="blue" name="robot" conf={0.97}>Robots</Det> and tools that{' '}
              <Det color="magenta" name="perceive" conf={0.99}>see,</Det>{' '}
              <Det color="amber" name="plan" conf={0.94}>plan</Det> and act.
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
            <span className={s.pbox} data-box><Box name="person" conf={0.99} />
              <img src={asset(profile.photo)} alt={profile.name} data-photo />
              <span className={s.face} data-box><Box name="face" conf={0.98} /></span>
            </span>
            <figcaption data-readout>5 objects detected · 12 ms · {profile.location}</figcaption>
          </figure>
        </div>
        <a className={s.hint} href="#about" data-hint>Scroll to run inference</a>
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
          <ol className={s.tl} data-tl>
            <li className={s.fill} data-fill aria-hidden="true" />
            {experience.map(e => (
              <li key={e.title} className={`${s.ti} ${s.lit}`} data-ti>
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
        <div data-pin>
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
            <button className={filter === 'all' ? s.on : undefined} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All</button>
            {CATEGORIES.map(c => (
              <button key={c.id} style={k(c.color)} className={filter === c.id ? s.on : undefined}
                aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>{c.label}</button>
            ))}
          </div>
        </div>
        <div className={s.viewport} ref={viewport} onScroll={onScroll}>
        <div className={s.strip}>
          {shown.map(p => {
            const c = cat(p.category);
            const Tag = p.repo ? 'a' : 'article';
            return (
              <Tag key={p.name} className={s.card} style={k(c.color)} data-card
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
        </div>
        <div className={s.c}>
          <div className={s.foot}>
            <span>Frame <span ref={frameNow}>01</span> of {pad2(shown.length)}</span>
            <div className={s.bar}><i ref={bar} /></div>
            <span>scroll or use the arrows</span>
          </div>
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

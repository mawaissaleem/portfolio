import Icon from '../Icon';
import { asset, devicon } from '../../data/portfolioData';
import s from './Bento.module.css';

function Bento({ data }) {
  const { profile, links, now, projects, experience, education, thesis, stack, certifications } = data;
  const [hero, ...rest] = projects.filter(p => p.featured);
  const others = projects.filter(p => !p.featured);

  return (
    <div className={s.page}>
      <header className={s.top}>
        <b>{profile.shortName.split(' ')[0].toLowerCase()}.</b>
        <nav className={s.nav}>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className={s.btn} href={asset(profile.cv)} target="_blank" rel="noreferrer">CV <Icon name="download" size={15} /></a>
      </header>

      <main className={s.grid}>
        <section className={`${s.t} ${s.intro}`}>
          <span className={s.lbl}>{profile.title}</span>
          <h1>I build <em>local-first</em> tools and robots that think.</h1>
          <p>{profile.name}. {profile.degree}. Getting back into robotics, computer vision and ROS.</p>
          <div className={s.btns}>
            <a className={`${s.btn} ${s.primary}`} href="#projects">See projects</a>
            <a className={s.btn} href={`mailto:${profile.email}`}>Email me</a>
          </div>
        </section>

        <div className={`${s.t} ${s.photo}`}>
          <img src={asset(profile.photo)} alt={profile.name} />
        </div>

        <div className={`${s.t} ${s.now}`}>
          <span className={s.lbl}><i className={s.pulse} />Now</span>
          <div><h3>{now.role}</h3><small>{now.org} · {now.focus}</small></div>
        </div>

        <div className={`${s.t} ${s.loc}`}>
          <span className={s.lbl}>Based in</span>
          <div><h3>{profile.location}</h3><small>{profile.status}</small></div>
        </div>

        <a id="projects" className={`${s.t} ${s.feat}`} href={hero.repo} target="_blank" rel="noreferrer">
          <span className={s.lbl}>Featured project</span>
          <img className={s.shot} src={asset(hero.image)} alt={`${hero.name} screenshot`} loading="lazy" />
          <h3>{hero.name} <Icon name="arrow" /></h3>
          <p>{hero.description}</p>
          <div className={s.chips}>{hero.tags.map(t => <span key={t}>{t}</span>)}</div>
        </a>

        {rest.map(p => (
          <a key={p.name} className={`${s.t} ${s.small}`} href={p.repo} target="_blank" rel="noreferrer">
            <img className={s.thumb} src={asset(p.image)} alt="" loading="lazy" />
            <div className={s.smallBody}>
              <span className={s.ico}><Icon name={p.icon} /></span>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
            </div>
          </a>
        ))}

        <div className={`${s.t} ${s.stack}`}>
          <span className={s.lbl}>Stack</span>
          <div className={s.logos}>
            {stack.map(t => (
              <span key={t.name}><img src={devicon(t.icon)} alt="" className={t.invert ? s.invert : undefined} />{t.name}</span>
            ))}
          </div>
        </div>

        <div id="experience" className={`${s.t} ${s.exp}`}>
          <span className={s.lbl}>Experience</span>
          {experience.map(e => (
            <div key={e.title} className={s.row}>
              <div><h4>{e.title}</h4><small>{e.org} · {e.detail}</small></div>
              <span className={s.year}>{e.when}</span>
            </div>
          ))}
        </div>

        <div className={`${s.t} ${s.edu}`}>
          <span className={s.lbl}>Education</span>
          {education.map(e => (
            <div key={e.degree} className={s.row}>
              <div><h4>{e.degree}</h4><small>{e.org} · {e.detail}</small></div>
              <span className={s.year}>{e.when}</span>
            </div>
          ))}
        </div>

        <div className={`${s.t} ${s.thesis}`}>
          <div className={s.num}>{thesis.metric}</div>
          <div><span className={s.lbl}>Master's thesis · {thesis.metricLabel}</span><h3>{thesis.title}</h3></div>
        </div>

        <div className={`${s.t} ${s.certs}`}>
          <span className={s.lbl}>Certifications</span>
          {certifications.map(c => (
            <a key={c.name} href={c.link} target="_blank" rel="noreferrer" className={s.cert}>
              <Icon name="award" size={16} /><span>{c.name}</span><small>{c.provider}</small>
            </a>
          ))}
        </div>

        <div className={`${s.t} ${s.more}`}>
          <span className={s.lbl}>More robotics &amp; ML</span>
          {others.map(p => {
            const Tag = p.repo ? 'a' : 'div';
            return (
              <Tag key={p.name} className={s.moreRow} {...(p.repo ? { href: p.repo, target: '_blank', rel: 'noreferrer' } : {})}>
                <Icon name={p.icon} size={16} /><span>{p.name}</span><small>{p.tags.join(' · ')}</small>
              </Tag>
            );
          })}
        </div>

        <section id="contact" className={`${s.t} ${s.cta}`}>
          <span className={s.lbl}>Contact</span>
          <h3>Got a robot, a dataset, or a hard problem?</h3>
          <div className={s.ctaRow}>
            <a href={`mailto:${profile.email}`}><Icon name="mail" size={18} />{profile.email}</a>
            <span className={s.ctaLinks}>
              <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            </span>
          </div>
        </section>
      </main>
      <footer className={s.foot}>© {new Date().getFullYear()} {profile.name}</footer>
    </div>
  );
}

export default Bento;

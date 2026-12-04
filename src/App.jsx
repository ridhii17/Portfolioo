import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, AtSign, Atom, BriefcaseBusiness,
  Check, ChevronDown, Code2, Compass, Download, ExternalLink, GitBranch, Github,
  GraduationCap, Layers3, Linkedin, Menu, Moon, Sparkles, Sun, X,
} from 'lucide-react'
import Reveal from './components/Reveal.jsx'
import { focusAreas, navigation, profile, projects, skills } from './data/portfolio.js'

function SocialLink({ href, label, children, className = '' }) {
  return <a className={className} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} aria-label={label}>{children}</a>
}

function moveHeroSpotlight(event) {
  if (event.pointerType !== 'mouse') return
  const bounds = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
  event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
}

function resetHeroSpotlight(event) {
  event.currentTarget.style.removeProperty('--pointer-x')
  event.currentTarget.style.removeProperty('--pointer-y')
}

function Header({ theme, onTheme, menuOpen, setMenuOpen }) {
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const sections = navigation.map(item => document.querySelector(item.href)).filter(Boolean)
    if (!('IntersectionObserver' in window) || !sections.length) return
    const observer = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (current) setActiveSection(`#${current.target.id}`)
    }, { rootMargin: '-28% 0px -62% 0px', threshold: [0, .2, .5] })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Ridhi Puri home">
          <span className="brand-mark">r<span>.</span></span><span className="brand-name">Ridhi Puri</span>
        </a>
        <nav id="primary-navigation" className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navigation.map(item => <a key={item.href} href={item.href} className={activeSection === item.href ? 'active' : ''} aria-current={activeSection === item.href ? 'location' : undefined} onClick={() => { setActiveSection(item.href); setMenuOpen(false) }}>{item.label}</a>)}
          <a className="nav-resume mobile-resume" href="/Ridhi-Puri-Resume.pdf" download><Download size={14} /> Résumé</a>
        </nav>
        <div className="header-actions">
          <SocialLink href={profile.github} label="GitHub profile" className="header-social"><Github size={17} /></SocialLink>
          <SocialLink href={profile.linkedin} label="LinkedIn profile" className="header-social"><Linkedin size={16} /></SocialLink>
          <button className="theme-button" type="button" onClick={onTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title="Toggle color theme">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="button button-small button-outline header-resume" href="/Ridhi-Puri-Resume.pdf" download>Résumé <ArrowDown size={14} /></a>
          <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: .25 })
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

function SectionHeading({ eyebrow, title, children, number }) {
  return (
    <div className="section-heading">
      <div className="section-kicker"><span>{number}</span><span className="kicker-rule" />{eyebrow}</div>
      <div className="section-title-row"><h2>{title}</h2>{children && <p>{children}</p>}</div>
    </div>
  )
}

function Hero({ reduceMotion }) {
  const [interestIndex, setInterestIndex] = useState(0)
  const rotatingInterests = ['Creative Developer', 'CSE Student', 'AI Explorer']
  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => setInterestIndex(index => (index + 1) % rotatingInterests.length), 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
      <div className="hero-content">
        <motion.div className="availability-pill" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
          <span className="availability-dot" /> Open to learning & opportunities
        </motion.div>
        <motion.p className="hero-hello" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .08 }}>HELLO, I’M RIDHI.</motion.p>
        <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: .9, delay: .12 }}>
          <span>RIDHI</span><span className="gradient-text">PURI<span className="hero-period">.</span></span>
        </motion.h1>
        <motion.div className="hero-role" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}>
          <span className="role-line" /><motion.span key={rotatingInterests[interestIndex]} className="hero-role-current" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }}>{rotatingInterests[interestIndex]}</motion.span><span className="role-separator">/</span><span>CSE · AI · WEB</span>
        </motion.div>
        <motion.p className="hero-tagline" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .32 }}>
          Turning curiosity into <span>code</span> and ideas into <span>experiences.</span>
        </motion.p>
        <motion.div className="hero-buttons" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .42 }}>
          <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={16} /></a>
          <a className="button button-outline" href="#contact">Let’s connect <ArrowUpRight size={16} /></a>
        </motion.div>
        <motion.div className="hero-social-row" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}>
          <span>Find me on</span>
          <SocialLink href={profile.github} label="GitHub profile"><Github size={16} /> GitHub <ExternalLink size={12} /></SocialLink>
          <span className="social-divider" />
          <SocialLink href={profile.linkedin} label="LinkedIn profile"><Linkedin size={15} /> LinkedIn <ExternalLink size={12} /></SocialLink>
        </motion.div>
      </div>
      <motion.div className="hero-art-wrap" initial={reduceMotion ? false : { opacity: 0, scale: .97, x: 14 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .8, delay: .18 }}>
        <div className="hero-art-glow" />
        <div className="hero-art" onPointerMove={moveHeroSpotlight} onPointerLeave={resetHeroSpotlight}>
          <div className="art-topline"><span className="art-live"><span /> DIGITAL FORM / 001</span><span className="art-index">CSE · 2028</span></div>
          <div className="developer-visual" role="img" aria-label={profile.photo ? 'Ridhi Puri profile photograph in a digital composition' : 'Abstract crystalline form with animated orbital ribbons and technology symbols'}>
            <div className="visual-grid" />
            <div className="visual-orbit visual-orbit-one" /><div className="visual-orbit visual-orbit-two" />
            <div className="energy-ribbon energy-ribbon-one" /><div className="energy-ribbon energy-ribbon-two" /><div className="energy-ribbon energy-ribbon-three" />
            {profile.photo
              ? <div className="visual-photo"><img src={profile.photo} alt="" /></div>
              : <div className="sculpture-object"><span className="sculpture-light" /><span className="sculpture-facet facet-one" /><span className="sculpture-facet facet-two" /><span className="sculpture-cut" /></div>}
            <span className="visual-particle particle-one" /><span className="visual-particle particle-two" /><span className="visual-particle particle-three" /><span className="visual-particle particle-four" /><span className="visual-particle particle-five" />
            <span className="orbit-node orbit-node-code"><Code2 size={17} /></span>
            <span className="orbit-node orbit-node-spark"><Sparkles size={15} /></span>
            <span className="orbit-node orbit-node-atom"><Atom size={18} /></span>
            <div className="hero-float-card code-float"><span className="float-caption">A THOUGHT, THEN A BUILD</span><code><b>const</b> ideas = <em>build</em>();</code><span className="code-cursor" /></div>
            <div className="hero-float-card stack-float"><span className="stack-float-mark"><Layers3 size={16} /></span><span><b>Curiosity</b><small>always in the stack</small></span><ArrowUpRight size={15} /></div>
          </div>
          <div className="art-footline"><span>IDEA → INTERACTION</span><span className="art-cross">✳</span><span>FORM / FUNCTION</span></div>
        </div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span className="scroll-line" /> Scroll to explore <ChevronDown size={13} /></a>
      <div className="hero-index">01 <span /> 09</div>
    </section>
  )
}

function About() {
  const cards = [
    { icon: <GraduationCap size={17} />, label: 'Education', value: 'B.Tech · CSE' },
    { icon: <Layers3 size={17} />, label: 'College', value: 'Baba Banda Singh Bahadur Engineering College' },
    { icon: <Compass size={17} />, label: 'Graduation', value: 'Expected 2028' },
    { icon: <Code2 size={17} />, label: 'Curiosity', value: 'Software · AI · Games' },
  ]
  return (
    <section className="section-shell about-section" id="about">
      <div className="about-header">
        <Reveal className="about-headline">
          <div className="section-kicker"><span>01</span><span className="kicker-rule" />A LITTLE ABOUT ME</div>
          <h2>CURIOUS BY<br /><span>NATURE.</span></h2>
          <h2 className="about-headline-second">BUILDER BY<br /><span>CHOICE.</span></h2>
        </Reveal>
        <Reveal className="about-side-note" delay={120}>
          <span className="about-monogram">RP<span>·</span></span>
          <p>Learning in public.<br />Building with intent.</p>
          <span className="about-note-index">STUDENT / MAKER / EXPLORER</span>
        </Reveal>
      </div>
      <div className="about-editorial-grid">
        <Reveal className="about-biography">
          <span className="about-rail-label">01 — THE PERSON</span>
          <p className="about-lead">I am <strong>Ridhi Puri</strong>, a B.Tech Computer Science and Engineering student at Baba Banda Singh Bahadur Engineering College, graduating in 2028.</p>
          <p>I am passionate about software development, AI, web technologies, game development and creating useful digital experiences.</p>
          <p>I enjoy solving problems with code, exploring emerging technologies and turning ideas into interactive applications.</p>
          <div className="about-signature">Ridhi <span>✳</span></div>
        </Reveal>
        <Reveal className="about-facts" delay={70}>
          {cards.map((card, i) => <article className="about-fact" key={card.label}><span className="fact-index">0{i + 1}</span><span className="fact-icon">{card.icon}</span><div><span>{card.label}</span><strong>{card.value}</strong></div><ArrowUpRight size={15} /></article>)}
        </Reveal>
        <Reveal className="about-curiosity" delay={140}>
          <div className="curiosity-topline"><span>02 — CURIOSITY MAP</span><ArrowDownRight size={18} /></div>
          <h3>Always looking<br />a little further.</h3>
          <div className="curiosity-orbit" aria-hidden="true"><span>MAKE</span><i /><b>✳</b></div>
          <div className="about-interest-list">{focusAreas.map((area, i) => <span key={area}><i>{String(i + 1).padStart(2, '0')}</i>{area}</span>)}</div>
        </Reveal>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section-shell skills-section" id="skills">
      <Reveal><SectionHeading number="02" eyebrow="My current toolkit" title={<>Skills in progress<span className="heading-dot">.</span></>}>
        A growing toolkit for turning an idea into something people can use.
      </SectionHeading></Reveal>
      <div className="skill-wall">
        <Reveal className="skill-wall-aside">
          <span className="skill-wall-index">TOOLS / 10</span>
          <h3>Made of<br /><span>many layers.</span></h3>
          <p>Languages, frameworks and tools I’m learning through hands-on work. No scores — just what I’ve used so far.</p>
          <a href="#projects">See them in use <ArrowRight size={15} /></a>
          <span className="skill-wall-orbit" aria-hidden="true"><i /><b /></span>
        </Reveal>
        <div className="skill-wall-grid">{skills.map((item, i) => <Reveal key={item.name} delay={i * 35} className={`skill-tile skill-tile-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}><span className="skill-tile-index">{String(i + 1).padStart(2, '0')}</span><span className="skill-logo" aria-hidden="true">{skillMarks[item.name] || item.mark}</span><strong>{item.name}</strong><small>{item.category}</small><span className="tile-glow" /></Reveal>)}</div>
      </div>
      <Reveal className="skills-note"><Sparkles size={15} /><span>The list grows as I do. I only include technologies I’ve actually worked with.</span><a href="#contact">Suggest something to learn <ArrowRight size={14} /></a></Reveal>
    </section>
  )
}

const skillMarks = {
  JavaScript: 'JS', Python: 'Py', HTML: '5', CSS: '3',
  React: <Atom size={18} />, 'Node.js': 'N', Git: <GitBranch size={17} />,
  GitHub: <Github size={18} />, 'VS Code': <Code2 size={17} />, Figma: 'F',
}

function ProjectPreview({ kind }) {
  if (kind === 'tasks') return <div className="preview-window tasks-preview"><div className="window-bar"><span /><span /><span /><i>today / dashboard</i></div><div className="tasks-ui"><div className="mini-sidebar"><b>☰</b><span className="side-on" /><span /><span /><span /></div><div className="task-main"><div className="tiny-eyebrow">MONDAY, 09:41 AM</div><b>Good morning.</b><small>Let’s make today count.</small><div className="task-progress"><span style={{ width: '68%' }} /></div><div className="tiny-task"><i>✓</i><span>Plan the week</span></div><div className="tiny-task"><i className="check-empty" /><span>Ship something useful</span></div><div className="tiny-task"><i className="check-empty" /><span>Take a little break</span></div></div></div></div>
  if (kind === 'portfolio') return <div className="preview-window portfolio-preview"><div className="port-hero"><div className="port-nav"><i /> <span>ABOUT&nbsp; WORK&nbsp; CONTACT</span></div><div className="port-copy"><small>HELLO, I’M</small><b>Ridhi<br /><em>Puri.</em></b><i>CREATIVE DEVELOPER · STUDENT</i></div><div className="port-circle">✳</div></div><div className="port-bottom"><span>01&nbsp; / &nbsp;SELECTED WORK</span><span>↗</span></div></div>
  if (kind === 'image') return <div className="preview-window image-preview"><div className="image-menu"><b>✳ imagine</b><span>Explore&nbsp; My creations</span><i>✦</i></div><div className="image-layout"><div className="image-prompt"><small>DESCRIBE YOUR IMAGE</small><div>A quiet moment<br />in a <em>colourful</em> world<span>|</span></div><button>Dream it <ArrowRight size={11} /></button></div><div className="generated-art"><div className="art-sun" /><div className="art-mountain mountain-one" /><div className="art-mountain mountain-two" /><div className="art-ground" /></div></div><div className="image-controls"><span>✧&nbsp; Dreamy</span><span>▧&nbsp; 1:1</span><span>✳&nbsp; Generate</span></div></div>
  return <div className="preview-window cube-preview"><div className="cube-top"><span>PUZZLE / 3D</span><span>01:24</span></div><div className="cube-scene"><div className="cube-object"><span /><span /><span /><span /><span /><span /></div><span className="cube-axis">x&nbsp; y&nbsp; z</span></div><div className="cube-bottom"><span>DRAG TO ROTATE</span><span>↻ SCRAMBLE</span></div></div>
}

function Projects() {
  const showcaseProjects = [...projects].sort((a, b) => Number(Boolean(b.previewImage)) - Number(Boolean(a.previewImage)))

  return (
    <section className="section-shell projects-section" id="projects">
      <Reveal><SectionHeading number="03" eyebrow="A few things I’ve made" title={<>Selected work.<br /><span>Built with curiosity.</span></>}>
        Real projects, shaped by curiosity and the lessons that come from building.
      </SectionHeading></Reveal>
      <div className="projects-grid">{showcaseProjects.map((project, i) => <Reveal key={project.number} delay={i * 65} className={`project-card project-card-${i + 1}`}><div className={`project-art project-art-${project.kind} ${project.previewImage ? 'has-capture' : ''}`}>{project.previewImage ? <img className="project-capture" src={project.previewImage} alt={project.previewAlt} loading="lazy" decoding="async" /> : <ProjectPreview kind={project.kind} />}<span className="project-index">{String(i + 1).padStart(2, '0')}</span><span className="preview-note"><Sparkles size={12} /> {project.previewImage ? 'REPOSITORY CAPTURE' : 'VISUAL STUDY'}</span></div><div className="project-body"><div className="project-title-row"><div><span className="project-eyebrow">PROJECT {String(i + 1).padStart(2, '0')}</span><h3>{project.name}</h3></div><a className="project-link-icon" href={project.repository} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository`}><ArrowUpRight size={19} /></a></div><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a href={project.repository} target="_blank" rel="noreferrer"><Github size={15} /> View repository <ArrowUpRight size={14} /></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="demo-link">Live demo <ExternalLink size={13} /></a>}</div></div></Reveal>)}</div>
      <Reveal className="projects-foot"><span>MORE EXPERIMENTS, MORE LESSONS.</span><a href={profile.github} target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={14} /></a></Reveal>
    </section>
  )
}

function Education() {
  const coursework = ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Database Management Systems', 'Operating Systems', 'Computer Networks', 'Software Engineering']
  return (
    <section className="section-shell education-section" id="education">
      <Reveal><SectionHeading number="04" eyebrow="The learning path" title={<>Grounded in learning<span className="heading-dot">.</span></>}>
        The academic foundation behind what I’m building.
      </SectionHeading></Reveal>
      <div className="education-layout"><Reveal className="education-timeline"><div className="timeline-line" /><div className="timeline-node"><GraduationCap size={17} /></div><article className="education-card"><div className="edu-top"><span className="edu-status"><i /> IN PROGRESS</span><span className="edu-years">EXPECTED 2028</span></div><h3>{profile.education.degree}</h3><p className="edu-branch">{profile.education.branch}</p><p className="edu-school">{profile.education.institution}</p><div className="edu-footer"><span>Expected graduation</span><b>{profile.education.graduation}</b><span className="cgpa-placeholder">CGPA · add when ready</span></div></article></Reveal>
        <Reveal className="coursework-card" delay={90}><div className="coursework-top"><span>AREAS OF STUDY</span><span className="coursework-edit">EDITABLE</span></div><h3>Coursework interests</h3><p>Topics I’m interested in studying. Add a course here once you’ve taken it.</p><div className="coursework-tags">{coursework.map((course, i) => <span key={course}><i>{String(i + 1).padStart(2, '0')}</i>{course}</span>)}</div></Reveal></div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section-shell experience-section" id="experience">
      <Reveal><SectionHeading number="05" eyebrow="The journey so far" title={<>Every great developer<br /><span>starts by building.</span></>}>
        A real picture of where I am and where I hope to go.
      </SectionHeading></Reveal>
      <Reveal className="journey-card"><div className="journey-aside"><span className="journey-icon"><Sparkles size={21} /></span><span className="journey-counter">01 / NEXT CHAPTER</span></div><div className="journey-content"><div className="journey-status"><span /> CURRENTLY BUILDING MY SKILLS AND EXPLORING OPPORTUNITIES</div><h3>Still learning.<br /><span>Already building.</span></h3><p>I’m growing through personal development projects, curiosity-led exploration, and the habit of learning by doing. I’m excited to bring that energy to an internship, collaborative build, or opportunity where I can contribute and keep improving.</p><a className="text-link" href="#contact">Let’s talk about what’s next <ArrowRight size={15} /></a></div><div className="journey-stamp">IN<br />PROGRESS<span>✳</span></div></Reveal>
    </section>
  )
}

function CodingJourney() {
  const [github, setGithub] = useState(null)
  const [apiStatus, setApiStatus] = useState('loading')
  const [githubRepos, setGithubRepos] = useState([])
  const [repoStatus, setRepoStatus] = useState('loading')
  useEffect(() => {
    const profileController = new AbortController()
    const reposController = new AbortController()
    const profileTimeout = window.setTimeout(() => profileController.abort(), 5000)
    const reposTimeout = window.setTimeout(() => reposController.abort(), 5000)
    fetch('https://api.github.com/users/ridhii17', { signal: profileController.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then(response => { if (!response.ok) throw new Error('Profile unavailable'); return response.json() })
      .then(data => { setGithub(data); setApiStatus('ready') })
      .catch(() => setApiStatus('offline'))
      .finally(() => window.clearTimeout(profileTimeout))
    fetch('https://api.github.com/users/ridhii17/repos?sort=updated&per_page=100', { signal: reposController.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then(response => { if (!response.ok) throw new Error('Repositories unavailable'); return response.json() })
      .then(data => { setGithubRepos(data); setRepoStatus('ready') })
      .catch(() => setRepoStatus('offline'))
      .finally(() => window.clearTimeout(reposTimeout))
    return () => {
      window.clearTimeout(profileTimeout)
      window.clearTimeout(reposTimeout)
      profileController.abort()
      reposController.abort()
    }
  }, [])
  const reposByName = new Map(githubRepos.map(repo => [repo.name, repo]))
  return (
    <section className="section-shell coding-section" id="coding">
      <Reveal><SectionHeading number="06" eyebrow="Beyond the portfolio" title={<>Explore my coding journey<span className="heading-dot">.</span></>}>
        My public work and the profiles I’m building next.
      </SectionHeading></Reveal>
      <div className="coding-grid"><Reveal className="github-card"><div className="github-card-top"><span className="github-icon-large"><Github size={25} /></span><span className="live-indicator"><i /> PUBLIC PROFILE</span></div><div className="github-identity"><img src={github?.avatar_url || 'https://github.com/ridhii17.png'} alt="Ridhi Puri GitHub avatar" loading="lazy" /><div><h3>{github?.name || profile.name}</h3><span>@ridhii17</span></div><a className="github-open" href={profile.github} target="_blank" rel="noreferrer" aria-label="Open GitHub profile"><ArrowUpRight size={18} /></a></div><p>{github?.bio || 'Computer Science Engineering student, learning and building in public.'}</p><div className="github-stats"><div><span>Repositories</span><strong>{apiStatus === 'ready' ? github.public_repos : apiStatus === 'loading' ? '…' : '—'}</strong></div><div><span>Followers</span><strong>{apiStatus === 'ready' ? github.followers : apiStatus === 'loading' ? '…' : '—'}</strong></div><div><span>Location</span><strong>{github?.location || '—'}</strong></div></div><a className="button button-github" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> Explore GitHub <ArrowUpRight size={14} /></a><span className="api-note">{apiStatus === 'ready' ? 'Public profile data · GitHub API' : apiStatus === 'offline' ? 'Live stats unavailable right now' : 'Loading live public profile…'}</span></Reveal>
        <div className="coding-side"><Reveal className="coding-repos"><div className="coding-side-head"><span>RECENT PROJECTS</span><a href={profile.github} target="_blank" rel="noreferrer">View all <ArrowUpRight size={12} /></a></div>{projects.map(project => { const repo = reposByName.get(project.repository.split('/').pop()); return <a className="repo-row" href={repo?.html_url || project.repository} key={project.number} target="_blank" rel="noreferrer"><span className="repo-icon"><Code2 size={14} /></span><span className="repo-info"><b>{project.name}</b><small>{repoStatus === 'ready' ? `${repo?.language || project.tags[0]} · ${repo?.stargazers_count ?? 0} stars` : project.tags.slice(0, 2).join(' · ')}</small></span><ArrowUpRight size={14} /></a>})}</Reveal>
          <Reveal className="profile-placeholders" delay={90}><div className="coding-side-head"><span>MORE PLACES TO CODE</span><span className="soon-tag">UP NEXT</span></div><div className="placeholder-profile"><span className="leetcode-mark">L</span><span><b>LeetCode</b><small>Profile link to be added</small></span><span className="profile-arrow">↗</span></div><div className="placeholder-profile"><span className="hackerrank-mark">H</span><span><b>HackerRank</b><small>Profile link to be added</small></span><span className="profile-arrow">↗</span></div><div className="achievement-note"><Sparkles size={14} /><span>Coding achievements will show up here when there’s something to celebrate.</span></div></Reveal>
        </div></div>
    </section>
  )
}

function Recognition() {
  const items = [
    { label: 'CERTIFICATIONS', title: 'A space for credentials', icon: <Check size={16} /> },
    { label: 'HACKATHONS & EVENTS', title: 'Next event, next idea', icon: <Sparkles size={16} /> },
    { label: 'COMMUNITY & OPEN SOURCE', title: 'Room to contribute', icon: <Code2 size={16} /> },
  ]
  return <section className="section-shell recognition-section" id="recognition"><Reveal><SectionHeading number="07" eyebrow="The milestones" title={<>Good things take practice<span className="heading-dot">.</span></>}>
    This space is ready for real milestones as they happen.
  </SectionHeading></Reveal><div className="recognition-grid">{items.map((item, i) => <Reveal key={item.label} delay={i * 70} className="recognition-card"><span className="recognition-icon">{item.icon}</span><span className="recognition-label">{item.label}</span><h3>{item.title}</h3><p>Add details here when earned or completed.</p><span className="recognition-mark">0{i + 1}</span></Reveal>)}</div></section>
}

function Contact() {
  const [formState, setFormState] = useState({ status: 'idle', message: '' })
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = Object.fromEntries(new FormData(form).entries())
    if (endpoint) {
      setFormState({ status: 'sending', message: 'Sending your message…' })
      try {
        const response = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        if (!response.ok) throw new Error('The form service could not accept the message.')
        form.reset()
        setFormState({ status: 'sent', message: 'Your message was sent. Thanks for reaching out!' })
      } catch {
        setFormState({ status: 'error', message: 'The message could not be sent. Please email me directly instead.' })
      }
      return
    }
    const subject = encodeURIComponent(data.subject)
    const body = encodeURIComponent(`Hi Ridhi,\n\n${data.message}\n\nFrom: ${data.name}\nReply to: ${data.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setFormState({ status: 'draft', message: 'Your email app should open with a prepared draft. Press Send there to deliver it.' })
  }

  return (
    <section className="contact-section" id="contact"><div className="section-shell contact-shell"><Reveal><SectionHeading number="08" eyebrow="Start a conversation" title={<>Let’s create something<br /><span>meaningful.</span></>}>
      I’m always excited to explore new technologies, collaborate on interesting projects and connect with people who love building things.
    </SectionHeading></Reveal><div className="contact-grid"><Reveal className="contact-details"><a className="email-card" href={`mailto:${profile.email}`}><span className="email-icon"><AtSign size={18} /></span><span><small>DROP ME A NOTE</small><b>{profile.email}</b></span><ArrowUpRight size={17} /></a><div className="contact-links"><span className="contact-label">OR FIND ME HERE</span><SocialLink href={profile.github} label="GitHub profile"><Github size={17} /> GitHub <ArrowUpRight size={13} /></SocialLink><SocialLink href={profile.linkedin} label="LinkedIn profile"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></SocialLink></div><div className="contact-availability"><span className="availability-glow" /> Open to internships, collaborations & good conversations.</div></Reveal><Reveal className="contact-form-wrap" delay={100}><form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row"><label>Your name<input name="name" type="text" autoComplete="name" placeholder="Jane Smith" required /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="jane@example.com" required /></label></div>
      <label>Subject<input name="subject" type="text" placeholder="What’s on your mind?" required /></label>
      <label>Your message<textarea name="message" rows="4" placeholder="A little context goes a long way…" required /></label>
      <button className="button button-primary form-submit" type="submit" disabled={formState.status === 'sending'}>{formState.status === 'sending' ? 'Sending…' : 'Send a message'} <ArrowRight size={15} /></button>
      <p className={`form-feedback ${formState.status}`} role="status" aria-live="polite">{formState.message || (endpoint ? 'Your message is sent securely through the configured form service.' : 'This opens a prepared email in your mail app.')}</p>
    </form></Reveal></div></div></section>
  )
}

function Footer() {
  return <footer className="site-footer"><div className="section-shell"><div className="footer-top"><a className="brand" href="#home"><span className="brand-mark">r<span>.</span></span><span className="brand-name">Ridhi Puri</span></a><p>Designed and Developed by Ridhi Puri.<span> ✳</span></p><a className="back-top" href="#home" aria-label="Back to top"><ArrowUpRight size={16} /></a></div><div className="footer-bottom"><span>B.Tech CSE <i>·</i> Class of 2028</span><span>© {new Date().getFullYear()} Ridhi Puri</span><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={`mailto:${profile.email}`}>Email</a></div></div></div></footer>
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('ridhi-theme') || 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('ridhi-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#080A12' : '#F5F6FC')
  }, [theme])
  useEffect(() => {
    function onKey(event) { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return <div className="app-shell min-h-screen antialiased"><a className="skip-link" href="#main-content">Skip to content</a><ScrollProgress /><Header theme={theme} onTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><main id="main-content"><Hero reduceMotion={reduceMotion} /><div className="section-divider" /><About /><Skills /><Projects /><Education /><Experience /><CodingJourney /><Recognition /><Contact /></main><Footer /></div>
}

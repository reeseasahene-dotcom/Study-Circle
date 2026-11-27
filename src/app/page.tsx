'use client';

import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, Clock3, GraduationCap, Menu, Sparkles, Users, X } from 'lucide-react';

const people = [
  { name: 'Amara O.', initials: 'AO', color: 'peach', course: 'Biomedical sciences', school: 'King’s College London', time: 'Weekday evenings', match: '98%', tags: ['Biology', 'Chemistry'] },
  { name: 'Leo M.', initials: 'LM', color: 'mint', course: 'Computer science', school: 'University of Manchester', time: 'Sunday afternoons', match: '94%', tags: ['Algorithms', 'Maths'] },
  { name: 'Maya R.', initials: 'MR', color: 'lilac', course: 'Psychology', school: 'University of Bristol', time: 'Flexible', match: '92%', tags: ['Research methods', 'Essays'] },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const [notice, setNotice] = useState('');
  const findCircle = () => { window.location.href = '/find'; };

  return (
    <main>
      <header className="nav-wrap"><nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="StudyCircle home"><span className="brand-mark"><BookOpen size={19} strokeWidth={2.2}/><span /></span><span>study<span className="brand-light">circle</span></span></a>
        <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a><a href="#matches" onClick={() => setMenuOpen(false)}>Find your people</a><a href="#features" onClick={() => setMenuOpen(false)}>Why StudyCircle</a>
        </div>
        <button className="nav-cta" onClick={findCircle}>Get early access <ArrowUpRight size={15}/></button>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </nav></header>

      <section className="hero shell" id="top">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> A better way to study, together</div>
          <h1>Good things happen<br/>when you <span className="headline-accent">study together.</span></h1>
          <p className="hero-sub">Meet people who get your goals, find your study rhythm, and make the hard stuff feel a little lighter.</p>
          <div className="hero-actions"><button className="button button-primary" onClick={findCircle}>Find your StudyCircle <ArrowRight size={17}/></button><a className="text-link" href="#how-it-works">See how it works <ArrowDown size={15}/></a></div>
          <div className="social-proof"><div className="avatar-stack"><span className="mini-avatar peach">A</span><span className="mini-avatar blue">J</span><span className="mini-avatar mint">M</span><span className="mini-avatar lilac">S</span></div><span>For the <strong>late-night revisers</strong><br/>and the <strong>“we’ve got this”</strong> friends.</span></div>
        </div>
        <div className="hero-art" aria-label="Preview of a StudyCircle student group">
          <div className="art-glow"/><div className="floating-note note-top"><Sparkles size={15}/> Your people are out there</div>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="center-card"><div className="circle-symbol"><BookOpen size={27}/><span/></div><span className="tiny-label">YOUR NEXT STUDY GROUP</span><h3>The Bio Bunch</h3><p>Good company. Great progress.</p><div className="center-avatars"><span className="portrait peach">A</span><span className="portrait blue">J</span><span className="portrait mint">M</span><span className="portrait lilac">S</span><span className="more-people">+2</span></div><div className="group-status"><span/> 4 studying this week</div></div>
          <div className="floating-note note-bottom"><span className="note-icon"><Clock3 size={15}/></span><span><strong>Tuesday, 6:30 pm</strong><br/>Organic chemistry · 45 min</span><span className="note-check"><Check size={15}/></span></div>
          <div className="sparkle sparkle-a">✳</div><div className="sparkle sparkle-b">✳</div><div className="decor-dot dot-a"/><div className="decor-dot dot-b"/>
        </div>
        <div className="hero-bottom"><span>MADE FOR THE WAY YOU LEARN</span><span className="bottom-rule"/><span className="bottom-caption">Your next study session could feel different.</span></div>
      </section>

      <section className="how-section" id="how-it-works"><div className="shell how-inner"><div className="section-top"><div><div className="eyebrow section-eyebrow"><span className="eyebrow-dot"/> LESS SOLO. MORE “LET’S GO.”</div><h2>Your kind of people.<br/><span className="serif-accent">Your kind of progress.</span></h2></div><p className="section-intro">Studying with the right people can change the whole feeling of it. We make finding them feel easy.</p></div>
        <div className="steps-grid"><article className="step-card"><span className="step-number">01</span><div className="step-icon lavender-icon"><Sparkles size={22}/></div><h3>A group that gets you</h3><p>We look at your subjects, goals and study style to suggest people you’ll actually click with.</p><a href="#matches" className="step-link">Meet your matches <ArrowUpRight size={15}/></a></article><article className="step-card"><span className="step-number">02</span><div className="step-icon peach-icon"><Users size={22}/></div><h3>Show up, side by side</h3><p>Set a time, bring your notes and settle into a study room where everyone’s rooting for you.</p><a href="#features" className="step-link">See the study room <ArrowUpRight size={15}/></a></article><article className="step-card"><span className="step-number">03</span><div className="step-icon mint-icon"><ArrowUpRight size={22}/></div><h3>Little steps add up</h3><p>See your streaks grow, celebrate your circle’s wins and keep each other moving forward.</p><a href="#features" className="step-link">Explore shared progress <ArrowUpRight size={15}/></a></article></div>
      </div></section>

      <section className="match-section" id="matches"><div className="shell match-layout"><div className="match-copy"><div className="eyebrow match-eyebrow"><span className="eyebrow-dot"/> YOUR PEOPLE ARE CLOSER THAN YOU THINK</div><h2>Find the ones who<br/>just <span className="serif-accent">get it.</span></h2><p>Same course, similar pace, shared “we can do this” energy. Your next favourite study group is a few clicks away.</p><button className="button button-light" onClick={findCircle}>Find your StudyCircle <ArrowRight size={17}/></button><div className="match-caption"><span className="tiny-spark">✳</span> Thoughtful matches. Real students. Better study days.</div></div>
        <div className="match-cards"><div className="match-heading"><span>PEOPLE YOU COULD STUDY WITH</span><span className="match-live"><span/> EARLY ACCESS PREVIEW</span></div>{people.map((p) => <article className="person-card" key={p.name}><div className={`person-avatar ${p.color}`}>{p.initials}</div><div className="person-info"><div className="person-name">{p.name}<span className="match-percent"><Sparkles size={12}/> {p.match} match</span></div><div className="person-course">{p.course} <span>·</span> {p.school}</div><div className="person-tags">{p.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><button aria-label={`Connect with ${p.name}`} className={`connect-button ${joined ? 'connected' : ''}`} onClick={() => { setJoined(true); setNotice(`You’re on the early access list to meet ${p.name} and your future study circle!`); }}>{joined ? <Check size={17}/> : <ArrowUpRight size={17}/>}</button></article>)}<div className="more-matches"><div className="more-icon"><GraduationCap size={17}/></div><span><strong>And your circle is growing.</strong><br/>New matches join every week.</span><ChevronDown size={16}/></div></div>
      </div>{notice && <div className="notice" role="status"><Check size={17}/>{notice}<button aria-label="Dismiss" onClick={() => setNotice('')}><X size={16}/></button></div>}</section>

      <section className="features-section" id="features"><div className="shell feature-layout"><div className="feature-heading"><div className="eyebrow section-eyebrow"><span className="eyebrow-dot"/> BUILT AROUND YOU</div><h2>Study better.<br/><span className="serif-accent">Feel better, too.</span></h2><p>A little structure, a lot of encouragement, and people who want to see you do well.</p></div><div className="feature-list"><article className="feature-row"><div className="feature-icon icon-violet"><Sparkles size={20}/></div><div><h3>Smart matching, softer starts</h3><p>Connect around your course, focus time and the things you’re working towards.</p></div><span className="feature-index">01</span></article><article className="feature-row"><div className="feature-icon icon-peach"><Users size={20}/></div><div><h3>Study rooms that feel welcoming</h3><p>Make space to focus, share a question and feel less on your own with it.</p></div><span className="feature-index">02</span></article><article className="feature-row"><div className="feature-icon icon-mint"><BookOpen size={20}/></div><div><h3>Progress worth celebrating</h3><p>Keep your small wins in view and cheer on the people learning beside you.</p></div><span className="feature-index">03</span></article></div></div></section>

      <section className="closing-section"><div className="closing-card shell"><div className="closing-spark">✳</div><div className="eyebrow closing-eyebrow"><span className="eyebrow-dot"/> YOUR NEXT CHAPTER STARTS HERE</div><h2>It’s easier when<br/><span className="serif-accent">we’re in it together.</span></h2><p>Join the early list and be the first to find your StudyCircle.</p><button className="button button-primary" onClick={findCircle}>Find your StudyCircle <ArrowRight size={17}/></button><span className="closing-note">A little less solo starts with a hello.</span></div></section>

      <footer className="footer"><div className="shell footer-main"><a className="brand footer-brand" href="#top"><span className="brand-mark"><BookOpen size={19}/><span/></span><span>study<span className="brand-light">circle</span></span></a><p>Find your people. Learn together.<br/>Achieve more.</p><div className="footer-links"><a href="#how-it-works">How it works</a><a href="#matches">Find your people</a><a href="#features">Why StudyCircle</a><a href="mailto:hello@studycircle.app">Say hello</a></div><a className="footer-top" href="#top">Back to top <ArrowUpRight size={15}/></a></div><div className="shell footer-bottom"><span>© 2026 StudyCircle. Made for the learning-together moments.</span><span>MADE WITH A LITTLE ✳ FOR STUDENTS</span></div></footer>
    </main>
  );
}

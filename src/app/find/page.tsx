import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock3, GraduationCap, Sparkles, Users } from 'lucide-react';

type SearchParams = Promise<{ course?: string; subjects?: string; goal?: string; time?: string; joined?: string | string[] }>;

const samplePeople = [
  { name: 'Amara O.', initials: 'AO', color: 'peach', course: 'A-level student · London', subjects: ['Biology', 'Chemistry'], time: 'Weekday evenings' },
  { name: 'Leo M.', initials: 'LM', color: 'mint', course: 'A-level student · Manchester', subjects: ['Chemistry', 'Maths'], time: 'Weekend afternoons' },
  { name: 'Maya R.', initials: 'MR', color: 'lilac', course: 'A-level student · Bristol', subjects: ['Biology', 'Maths'], time: 'Flexible' },
];

function getFit(person: (typeof samplePeople)[number], course: string, subjects: string, time: string) {
  const requestedSubjects = subjects.split(/[,;]+/).map((subject) => subject.trim().toLowerCase()).filter(Boolean);
  const matchedSubjects = requestedSubjects.filter((subject) => person.subjects.some((candidate) => candidate.toLowerCase().includes(subject) || subject.includes(candidate.toLowerCase())));
  const subjectScore = requestedSubjects.length ? Math.round((matchedSubjects.length / requestedSubjects.length) * 55) : 0;
  const preferredCourse = course.toLowerCase();
  const courseScore = preferredCourse.includes('a-level') || preferredCourse.includes('sixth form') ? 25 : preferredCourse.includes('undergraduate') || preferredCourse.includes('university') ? 15 : 18;
  const timeScore = person.time === time || person.time === 'Flexible' || time === 'Flexible' ? 20 : 8;
  return Math.min(99, 25 + subjectScore + courseScore + timeScore);
}

export default async function FindPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const course = params.course?.trim() ?? '';
  const subjects = params.subjects?.trim() ?? '';
  const goal = params.goal?.trim() ?? '';
  const time = params.time ?? '';
  const hasResults = Boolean(course && subjects && time);
  const joined = Array.isArray(params.joined) ? params.joined : params.joined ? [params.joined] : [];
  const matches = [...samplePeople].map((person) => ({ ...person, score: getFit(person, course, subjects, time) })).sort((a, b) => b.score - a.score);

  return (
    <main className="find-page">
      <header className="nav-wrap"><nav className="nav shell" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="StudyCircle home"><span className="brand-mark"><BookOpen size={19} strokeWidth={2.2}/><span /></span><span>study<span className="brand-light">circle</span></span></Link>
        <Link className="find-back" href="/"><ArrowLeft size={15}/> Back to home</Link>
      </nav></header>

      <section className="find-main shell">
        <div className="find-intro"><div className="eyebrow"><span className="eyebrow-dot"/> A GOOD STUDY GROUP STARTS HERE</div>
          <h1>{hasResults ? <>Your kind of<br/><span className="serif-accent">study people.</span></> : <>Let’s find your<br/><span className="serif-accent">StudyCircle.</span></>}</h1>
          <p>{hasResults ? 'Based on what you shared, here are a few students you might enjoy studying with.' : 'Tell us a little about how you learn. We’ll use it to suggest your kind of study people.'}</p>
          <div className="find-promise"><span><Check size={14}/></span> No account needed <i/> Takes about a minute</div>
        </div>

        {!hasResults ? <form className="preferences-card" action="/find" method="get">
          <div className="form-heading"><div className="step-icon lavender-icon"><Sparkles size={20}/></div><div><span className="form-kicker">YOUR STUDY STYLE</span><h2>What are you working on?</h2></div></div>
          <label className="form-label" htmlFor="course">Course or year of study <span>Required</span></label>
          <input id="course" name="course" placeholder="e.g. A-levels, Biomedical sciences" required maxLength={80} defaultValue={course}/>
          <label className="form-label" htmlFor="subjects">Subjects you’d like to study <span>Required</span></label>
          <input id="subjects" name="subjects" placeholder="e.g. Biology, Chemistry" required maxLength={100} defaultValue={subjects}/>
          <label className="form-label" htmlFor="goal">One thing you’re working towards <span className="optional">Optional</span></label>
          <input id="goal" name="goal" placeholder="e.g. Feel more confident before exams" maxLength={120} defaultValue={goal}/>
          <label className="form-label" htmlFor="time">When do you usually like to study? <span>Required</span></label>
          <select id="time" name="time" defaultValue={time} required><option value="" disabled>Choose a time that suits you</option><option>Weekday mornings</option><option>Weekday afternoons</option><option>Weekday evenings</option><option>Weekend mornings</option><option>Weekend afternoons</option><option>Flexible</option></select>
          <button className="button button-primary form-submit" type="submit">Show me my matches <ArrowRight size={17}/></button>
          <p className="privacy-note">Your answers stay in this browser session. This demo doesn’t send or save your details.</p>
        </form> : <div className="results-wrap">
          <div className="results-summary"><div><span className="form-kicker">YOUR STUDY PROFILE</span><h2>{course} <span>·</span> {subjects}</h2><p>{goal ? `Working towards: ${goal}` : 'Looking for people who like studying together.'} <span>·</span> {time}</p></div><Link className="edit-preferences" href="/find">Edit answers</Link></div>
          <div className="results-heading"><div><span className="form-kicker">A FEW PEOPLE TO GET YOU STARTED</span><h2>Good company, just around the corner.</h2></div><span className="results-count"><Users size={15}/> 3 suggestions</span></div>
          {matches.map((person) => <article className="result-card" key={person.name}>
            <div className={`result-avatar ${person.color}`}>{person.initials}</div><div className="result-details"><div className="result-name">{person.name}<span className="result-match"><Sparkles size={12}/> {person.score}% fit</span></div><div className="result-course"><GraduationCap size={13}/>{person.course}</div><div className="result-tags">{person.subjects.map((subject) => <span key={subject}>{subject}</span>)}<span><Clock3 size={11}/>{person.time}</span></div></div>
            <div className="result-actions"><form action="/find" method="get"><input type="hidden" name="course" value={course}/><input type="hidden" name="subjects" value={subjects}/><input type="hidden" name="goal" value={goal}/><input type="hidden" name="time" value={time}/>{joined.filter((name) => name !== person.name).map((name) => <input key={name} type="hidden" name="joined" value={name}/>)}<button className={`result-connect ${joined.includes(person.name) ? 'is-joined' : ''}`} name="joined" value={person.name}>{joined.includes(person.name) ? <><Check size={15}/> Added</> : <>Add to my list <ArrowRight size={14}/></>}</button></form><Link className="result-room-link" href={{ pathname: '/room', query: { partner: person.name, subject: person.subjects[0] } }}>Study together <ArrowRight size={13}/></Link></div>
          </article>)}
          <div className="results-actions"><p>{joined.length ? `${joined.length} student${joined.length === 1 ? '' : 's'} added to your shortlist for this session.` : 'Choose students to add them to your shortlist.'}</p><p>Demo suggestions use sample profiles and are ranked by course, subjects and study time. Your shortlist stays in this browser session only.</p></div>
        </div>}
      </section>
      <footer className="find-footer"><div className="shell"><Link className="brand" href="/"><span className="brand-mark"><BookOpen size={17}/><span/></span><span>study<span className="brand-light">circle</span></span></Link><span>Find your people. Learn together. Achieve more.</span></div></footer>
    </main>
  );
}

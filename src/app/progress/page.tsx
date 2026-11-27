'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Check, Clock3, Flame, Sparkles, Target } from 'lucide-react';
import { readStudySessions, STUDY_SESSION_EVENT, type StudySession } from '@/lib/progress';

function dateLabel(value: string) {
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(value));
}

export default function ProgressPage() {
  const [sessions, setSessions] = useState<StudySession[]>([]);

  useEffect(() => {
    setSessions(readStudySessions().sort((a, b) => b.completedAt.localeCompare(a.completedAt)));
    const refresh = () => setSessions(readStudySessions().sort((a, b) => b.completedAt.localeCompare(a.completedAt)));
    window.addEventListener(STUDY_SESSION_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(STUDY_SESSION_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const stats = useMemo(() => {
    const today = new Date().toDateString();
    const todaySessions = sessions.filter((session) => new Date(session.completedAt).toDateString() === today).length;
    const weekStart = new Date();
    weekStart.setHours(0, 0, 0, 0);
    weekStart.setDate(weekStart.getDate() - 6);
    const thisWeek = sessions.filter((session) => new Date(session.completedAt) >= weekStart);
    const activeDays = new Set(thisWeek.map((session) => new Date(session.completedAt).toDateString())).size;
    return { count: sessions.length, minutes: sessions.reduce((total, session) => total + session.minutes, 0), todaySessions, activeDays };
  }, [sessions]);

  const week = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, index) => {
      const day = new Date();
      day.setHours(0, 0, 0, 0);
      day.setDate(day.getDate() - (6 - index));
      const minutes = sessions.filter((session) => new Date(session.completedAt).toDateString() === day.toDateString()).reduce((total, session) => total + session.minutes, 0);
      return { date: day, label: new Intl.DateTimeFormat('en-GB', { weekday: 'short' }).format(day), minutes };
    });
    return days.map((day) => ({ ...day, height: day.minutes ? Math.max(13, Math.round((day.minutes / Math.max(...days.map((item) => item.minutes))) * 100)) : 4 }));
  }, [sessions]);

  return (
    <main className="progress-page">
      <header className="nav-wrap"><nav className="nav shell" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="StudyCircle home"><span className="brand-mark"><BookOpen size={19}/><span/></span><span>study<span className="brand-light">circle</span></span></Link>
        <div className="room-nav-links"><Link className="room-progress-nav active" href="/progress">My progress</Link><Link className="find-back" href="/room"><ArrowLeft size={15}/> Back to study room</Link></div>
      </nav></header>

      <section className="progress-main shell">
        <div className="progress-heading"><div><div className="eyebrow"><span className="eyebrow-dot"/> EVERY LITTLE BIT COUNTS</div><h1>Look how far<br/><span className="serif-accent">you’ve come.</span></h1><p>Your focus sessions add up. Take a moment to notice the work you’ve put in.</p></div><div className="progress-sticker"><Sparkles size={23}/><span>Progress over<br/>perfect.</span></div></div>

        <div className="progress-stats"><article className="stat-card"><div className="stat-icon icon-violet"><Target size={18}/></div><span className="form-kicker">FOCUS SESSIONS</span><strong>{stats.count}</strong><small>completed in this browser</small></article><article className="stat-card"><div className="stat-icon icon-peach"><Clock3 size={18}/></div><span className="form-kicker">TIME WELL SPENT</span><strong>{stats.minutes}<small> min</small></strong><small>one focused block at a time</small></article><article className="stat-card"><div className="stat-icon icon-mint"><Flame size={18}/></div><span className="form-kicker">ACTIVE DAYS</span><strong>{stats.activeDays}<small> / 7</small></strong><small>days with a session this week</small></article></div>

        <section className="week-card"><div className="week-heading"><div><span className="form-kicker">THE PAST 7 DAYS</span><h2>Your effort, day by day.</h2></div><span className="week-total"><Clock3 size={13}/>{week.reduce((total, day) => total + day.minutes, 0)} min</span></div><div className="week-bars" role="img" aria-label="Focus minutes during the past seven days">{week.map((day) => <div className="week-day" key={day.date.toISOString()}><span className="week-day-minutes">{day.minutes || ''}</span><div className="week-bar-track"><span className={day.minutes ? 'week-bar has-minutes' : 'week-bar'} style={{ height: `${day.height}%` }}/></div><span className="week-day-label">{day.label}</span></div>)}</div></section>

        <section className="history-card"><div className="history-heading"><div><span className="form-kicker">YOUR RECENT WINS</span><h2>Every session is a step forward.</h2></div><span className="history-total"><CalendarDays size={14}/>{stats.todaySessions} today</span></div>
          {sessions.length ? <div className="session-list">{sessions.slice(0, 10).map((session) => <article className="session-row" key={session.id}><span className="session-check"><Check size={15}/></span><div className="session-info"><strong>{session.goal}</strong><span>{dateLabel(session.completedAt)}</span></div><span className="session-duration"><Clock3 size={13}/>{session.minutes} min</span></article>)}</div> : <div className="progress-empty"><div className="empty-icon"><Sparkles size={22}/></div><h3>Your first win is waiting.</h3><p>Finish a focus session in your study room and it’ll appear here.</p><Link className="button button-primary" href="/room">Go to my study room <ArrowRight size={16}/></Link></div>}
        </section>
        <p className="progress-note">Progress is saved in this browser on this device. It isn’t shared with other students yet.</p>
      </section>
      <footer className="find-footer"><div className="shell"><Link className="brand" href="/"><span className="brand-mark"><BookOpen size={17}/><span/></span><span>study<span className="brand-light">circle</span></span></Link><span>Find your people. Learn together. Achieve more.</span></div></footer>
    </main>
  );
}

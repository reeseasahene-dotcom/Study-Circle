'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, Check, Clock3, Pause, Play, RotateCcw, Sparkles, Users } from 'lucide-react';
import { readStudySessions, STUDY_SESSION_EVENT, STUDY_SESSIONS_KEY, type StudySession } from '@/lib/progress';

type TimerState = { sessionMinutes: number; secondsLeft: number; running: boolean; completed: boolean; activeSessionId: string };

export default function StudyRoomPage() {
  const [sessionMinutes, setSessionMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [goal, setGoal] = useState('Revise one topic together');
  const [editingGoal, setEditingGoal] = useState(false);
  const [draftGoal, setDraftGoal] = useState(goal);
  const [completed, setCompleted] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);
  const [activeSessionId, setActiveSessionId] = useState('');
  const [onlinePeers, setOnlinePeers] = useState<string[]>([]);
  const [liveSyncAvailable, setLiveSyncAvailable] = useState(true);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const tabIdRef = useRef('');
  const peersRef = useRef<Record<string, number>>({});
  const roomStateRef = useRef<TimerState & { goal: string }>({ goal, sessionMinutes, secondsLeft, running, completed, activeSessionId });
  roomStateRef.current = { goal, sessionMinutes, secondsLeft, running, completed, activeSessionId };

  useEffect(() => {
    const savedGoal = window.localStorage.getItem('studycircle:current-goal');
    if (savedGoal) { setGoal(savedGoal); setDraftGoal(savedGoal); }
  }, []);

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') { setLiveSyncAvailable(false); return; }
    const tabId = window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
    tabIdRef.current = tabId;
    const channel = new BroadcastChannel('studycircle-room-preview');
    channelRef.current = channel;
    const publishPresence = () => channel.postMessage({ type: 'presence', id: tabId, at: Date.now() });

    channel.onmessage = (event: MessageEvent) => {
      const message = event.data as { type?: string; id?: string; at?: number; goal?: string; state?: TimerState };
      if (!message.id || message.id === tabId) return;
      if (message.type === 'hello') {
        peersRef.current[message.id] = Date.now();
        channel.postMessage({ type: 'snapshot', id: tabId, goal: roomStateRef.current.goal, state: roomStateRef.current });
        setOnlinePeers(Object.keys(peersRef.current));
      } else if (message.type === 'presence') {
        peersRef.current[message.id] = message.at ?? Date.now();
        setOnlinePeers(Object.keys(peersRef.current));
      } else if (message.type === 'snapshot' && message.state) {
        peersRef.current[message.id] = Date.now();
        setOnlinePeers(Object.keys(peersRef.current));
        if (message.goal) { setGoal(message.goal); setDraftGoal(message.goal); }
        setSessionMinutes(message.state.sessionMinutes);
        setSecondsLeft(message.state.secondsLeft);
        setRunning(message.state.running);
        setCompleted(message.state.completed);
        setActiveSessionId(message.state.activeSessionId);
      } else if (message.type === 'goal' && message.goal) {
        peersRef.current[message.id] = Date.now();
        setGoal(message.goal);
        setDraftGoal(message.goal);
      } else if (message.type === 'timer' && message.state) {
        peersRef.current[message.id] = Date.now();
        setSessionMinutes(message.state.sessionMinutes);
        setSecondsLeft(message.state.secondsLeft);
        setRunning(message.state.running);
        setCompleted(message.state.completed);
        setActiveSessionId(message.state.activeSessionId);
        setSessionRecorded(false);
      } else if (message.type === 'leave') {
        delete peersRef.current[message.id];
        setOnlinePeers(Object.keys(peersRef.current));
      }
    };

    channel.postMessage({ type: 'hello', id: tabId });
    publishPresence();
    const presenceTimer = window.setInterval(publishPresence, 5000);
    const pruneTimer = window.setInterval(() => {
      const now = Date.now();
      for (const [peerId, lastSeen] of Object.entries(peersRef.current)) if (now - lastSeen > 15000) delete peersRef.current[peerId];
      setOnlinePeers(Object.keys(peersRef.current));
    }, 5000);
    return () => {
      window.clearInterval(presenceTimer);
      window.clearInterval(pruneTimer);
      channel.postMessage({ type: 'leave', id: tabId });
      channel.close();
      channelRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!running || secondsLeft === 0) return;
    const timer = window.setInterval(() => setSecondsLeft((remaining) => Math.max(0, remaining - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running, secondsLeft]);

  useEffect(() => {
    if (secondsLeft === 0 && running) { setRunning(false); setCompleted(true); }
  }, [secondsLeft, running]);

  useEffect(() => {
    if (!completed || sessionRecorded) return;
    if (!activeSessionId || readStudySessions().some((session) => session.id === activeSessionId)) { setSessionRecorded(true); return; }
    const session: StudySession = { id: activeSessionId, goal, minutes: sessionMinutes, completedAt: new Date().toISOString() };
    window.localStorage.setItem(STUDY_SESSIONS_KEY, JSON.stringify([...readStudySessions(), session].slice(-50)));
    window.dispatchEvent(new CustomEvent<StudySession>(STUDY_SESSION_EVENT, { detail: session }));
    setSessionRecorded(true);
  }, [activeSessionId, completed, goal, sessionMinutes, sessionRecorded]);

  const totalSeconds = sessionMinutes * 60;
  const minutes = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
  const seconds = (secondsLeft % 60).toString().padStart(2, '0');
  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  function publishTimer(state: TimerState) {
    channelRef.current?.postMessage({ type: 'timer', id: tabIdRef.current, state });
  }

  function startOrPauseTimer() {
    if (secondsLeft === 0) {
      const sessionId = window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
      const state = { sessionMinutes, secondsLeft: totalSeconds, running: true, completed: false, activeSessionId: sessionId };
      setSecondsLeft(totalSeconds); setCompleted(false); setSessionRecorded(false); setActiveSessionId(sessionId); setRunning(true); publishTimer(state);
      return;
    }
    const nextRunning = !running;
    // Give the first session an ID when it starts; without one the completion
    // effect cannot save it to progress. Keep the same ID when pausing/resuming.
    const nextSessionId = nextRunning && !activeSessionId
      ? (window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`)
      : activeSessionId;
    const state = { sessionMinutes, secondsLeft, running: nextRunning, completed: false, activeSessionId: nextSessionId };
    setActiveSessionId(nextSessionId);
    setRunning(nextRunning); publishTimer(state);
  }

  function resetTimer() {
    const state = { sessionMinutes, secondsLeft: totalSeconds, running: false, completed: false, activeSessionId: '' };
    setRunning(false); setCompleted(false); setSessionRecorded(false); setActiveSessionId(''); setSecondsLeft(totalSeconds); publishTimer(state);
  }

  function changeDuration(value: number) {
    const state = { sessionMinutes: value, secondsLeft: value * 60, running: false, completed: false, activeSessionId: '' };
    setSessionMinutes(value); setSecondsLeft(value * 60); setRunning(false); setCompleted(false); setSessionRecorded(false); setActiveSessionId(''); publishTimer(state);
  }

  function saveGoal(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draftGoal.trim()) {
      setGoal(draftGoal.trim());
      window.localStorage.setItem('studycircle:current-goal', draftGoal.trim());
      channelRef.current?.postMessage({ type: 'goal', id: tabIdRef.current, goal: draftGoal.trim() });
    }
    setEditingGoal(false);
  }

  return (
    <main className="room-page">
      <header className="nav-wrap"><nav className="nav shell" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="StudyCircle home"><span className="brand-mark"><BookOpen size={19}/><span/></span><span>study<span className="brand-light">circle</span></span></Link>
        <div className="room-nav-links"><Link className="room-progress-nav" href="/progress">My progress</Link><Link className="find-back" href="/find"><ArrowLeft size={15}/> Back to matches</Link></div>
      </nav></header>

      <section className="room-main shell">
        <div className="room-heading"><div><div className="eyebrow"><span className="eyebrow-dot"/> YOUR SHARED STUDY SPACE</div><h1>Good to have you <span className="serif-accent">here.</span></h1><p>Settle in, choose one thing to focus on, and take it one session at a time.</p></div><span className="room-live"><i/> {liveSyncAvailable ? `${onlinePeers.length + 1} TAB${onlinePeers.length ? 'S' : ''} IN DEMO ROOM` : 'ROOM OPEN'}</span></div>

        <div className="room-grid">
          <section className="focus-card" aria-label="Focus timer">
            <div className="focus-top"><span className="form-kicker">FOCUS SESSION</span><label className="focus-length"><Clock3 size={13}/><span>SESSION</span><select aria-label="Focus session length" disabled={running} value={sessionMinutes} onChange={(event) => changeDuration(Number(event.target.value))}><option value={1}>1 min</option><option value={5}>5 min</option><option value={25}>25 min</option></select></label></div>
            <div className="timer-ring" style={{'--timer-progress': `${progress}%`} as React.CSSProperties}><div className="timer-inner"><span>{completed ? 'NICE WORK' : running ? 'YOU’RE IN FLOW' : 'READY WHEN YOU ARE'}</span><strong>{minutes}:{seconds}</strong><small>FOCUS TIME</small></div></div>
            <p className="timer-message">{completed ? 'You completed a focus session. Take a short break and celebrate the progress.' : 'One focused block. A little progress. You’ve got this.'}</p>
            <div className="timer-buttons"><button className="button button-primary" onClick={startOrPauseTimer}>{running ? <><Pause size={16}/> Pause session</> : <><Play size={16}/> {secondsLeft < totalSeconds ? 'Resume session' : 'Start focusing'}</>}</button><button className="reset-timer" aria-label="Reset timer" onClick={resetTimer}><RotateCcw size={16}/></button></div>
            <div className="timer-footnote"><span/> Timer syncs to other StudyCircle tabs in this browser</div>
          </section>

          <div className="room-side">
            <section className="goal-card"><div className="room-section-title"><div className="feature-icon icon-violet"><Sparkles size={18}/></div><div><span className="form-kicker">TODAY’S SHARED GOAL</span><h2>Small steps count.</h2></div></div>
              {editingGoal ? <form className="goal-form" onSubmit={saveGoal}><label htmlFor="room-goal">Set a focus for this session</label><input id="room-goal" value={draftGoal} onChange={(event) => setDraftGoal(event.target.value)} maxLength={100} autoFocus/><div><button type="submit" className="goal-save">Save goal <Check size={14}/></button><button type="button" className="goal-cancel" onClick={() => setEditingGoal(false)}>Cancel</button></div></form> : <><p className="goal-text">{goal}</p><button className="goal-edit" onClick={() => { setDraftGoal(goal); setEditingGoal(true); }}>Change our goal</button></>}
            </section>

            <section className="people-card"><div className="people-heading"><div><span className="form-kicker">YOUR STUDY CIRCLE</span><h2>Focused together</h2></div><span className="people-count"><Users size={14}/> {onlinePeers.length + 1} here</span></div>
              <div className="room-person"><div className="result-avatar lilac">Y</div><div className="room-person-info"><strong>You</strong><span>Here to focus</span></div><span className="person-online" aria-label="Online"/></div>
              {onlinePeers.map((peerId, index) => <div className="room-person" key={peerId}><div className={`result-avatar ${index % 2 ? 'mint' : 'peach'}`}>{index + 1}</div><div className="room-person-info"><strong>Study buddy {index + 1}</strong><span>Joined from another tab</span></div><span className="person-online" aria-label="Online"/></div>)}
              {onlinePeers.length === 0 && <p className="room-empty-peers">Open this room in a second tab to preview live room syncing.</p>}
              <div className="room-kind-note"><span>✳</span> Live preview works across tabs on this computer. It is not shared across devices yet.</div>
            </section>
          </div>
        </div>
        <p className="demo-label">Study room preview · live sync is limited to browser tabs on this computer</p>
      </section>
      <footer className="find-footer"><div className="shell"><Link className="brand" href="/"><span className="brand-mark"><BookOpen size={17}/><span/></span><span>study<span className="brand-light">circle</span></span></Link><span>Find your people. Learn together. Achieve more.</span></div></footer>
    </main>
  );
}

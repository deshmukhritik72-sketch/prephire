import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Code2,
  CheckCircle2,
  Circle,
  Copy,
  Check,
  Lightbulb,
  Play,
  RotateCcw,
  Timer,
  Calculator,
  Cpu,
  MessageSquareHeart,
  Search,
  Award
} from 'lucide-react';
import { PREP_TRACKS, PREP_NOTES } from '../data/prepNotesData';
import { PRACTICE_QUESTIONS } from '../data/prepQuestionsData';

const TRACK_ICONS = {
  aptitude: Calculator,
  dsa: Code2,
  technical: Cpu,
  hr: MessageSquareHeart
};

export default function PreparationView({
  activeTrack,
  setActiveTrack,
  completedTopics,
  onToggleTopicComplete,
  answeredMap,
  onRecordAnswer,
  onResetTrackProgress,
  mockAttempts = [],
  onSubmitMockTest
}) {
  const [mode, setMode] = useState('notes'); // 'notes' | 'practice' | 'mock'
  const [noteQuery, setNoteQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [copiedId, setCopiedId] = useState(null);
  const [expandedHints, setExpandedHints] = useState({});
  const [expandedSolutions, setExpandedSolutions] = useState({});

  // Timed Mock Test state
  const [mockState, setMockState] = useState('idle'); // 'idle' | 'running' | 'submitted'
  const [mockScope, setMockScope] = useState('all'); // 'all' | 'track'
  const [mockQuestions, setMockQuestions] = useState([]);
  const [mockAnswers, setMockAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(300);

  const currentTrackObj = PREP_TRACKS.find((t) => t.id === activeTrack) || PREP_TRACKS[0];

  const trackNotes = useMemo(() => {
    const list = PREP_NOTES[activeTrack] || [];
    const q = noteQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((n) =>
      [n.title, n.summary, ...n.keyPoints].join(' ').toLowerCase().includes(q)
    );
  }, [activeTrack, noteQuery]);

  const trackQuestions = useMemo(() => {
    return PRACTICE_QUESTIONS.filter((q) => {
      if (q.category !== activeTrack) return false;
      if (difficultyFilter !== 'All' && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [activeTrack, difficultyFilter]);

  const finishMockTest = () => {
    setMockState('submitted');
    onSubmitMockTest?.({
      scope: mockScope === 'all' ? 'All Tracks' : currentTrackObj.label,
      questionIds: mockQuestions.map((q) => q.id),
      answers: mockAnswers
    });
  };

  // Countdown timer for mock test
  useEffect(() => {
    if (mockState !== 'running') return;
    if (secondsLeft <= 0) {
      finishMockTest();
      return;
    }
    const id = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(id);
  }, [mockState, secondsLeft]);

  const handleCopy = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const startMockTest = () => {
    const pool = PRACTICE_QUESTIONS.filter(
      (q) => q.type === 'mcq' && (mockScope === 'all' || q.category === activeTrack)
    );
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 10);
    setMockQuestions(shuffled);
    setMockAnswers({});
    setSecondsLeft(shuffled.length * 45);
    setMockState('running');
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Stats for current track
  const allTrackNotes = PREP_NOTES[activeTrack] || [];
  const trackNotesDone = allTrackNotes.filter((n) => completedTopics.includes(n.id)).length;
  const allTrackQuestions = PRACTICE_QUESTIONS.filter((q) => q.category === activeTrack);
  const trackSolved = allTrackQuestions.filter((q) => answeredMap[q.id]).length;
  const trackCorrect = allTrackQuestions.filter((q) => answeredMap[q.id]?.correct).length;

  return (
    <div>
      {/* Header */}
      <div className="section-head">
        <div>
          <h2>Preparation Hub</h2>
          <p>Notes, formulas, code templates, and interactive practice across all 4 placement pillars</p>
        </div>

        <div className="tabs">
          <button
            className={`tab-btn ${mode === 'notes' ? 'active' : ''}`}
            onClick={() => setMode('notes')}
          >
            <BookOpen size={15} /> Study Notes
          </button>
          <button
            className={`tab-btn ${mode === 'practice' ? 'active' : ''}`}
            onClick={() => setMode('practice')}
          >
            <Code2 size={15} /> Practice Questions
          </button>
          <button
            className={`tab-btn ${mode === 'mock' ? 'active' : ''}`}
            onClick={() => setMode('mock')}
          >
            <Timer size={15} /> Timed Mock Test
          </button>
        </div>
      </div>

      {/* Track Tabs */}
      {mode !== 'mock' && (
        <div className="grid-4" style={{ marginBottom: 20 }}>
          {PREP_TRACKS.map((track) => {
            const Icon = TRACK_ICONS[track.id];
            const isSelected = activeTrack === track.id;
            const nList = PREP_NOTES[track.id] || [];
            const nDone = nList.filter((n) => completedTopics.includes(n.id)).length;
            const qList = PRACTICE_QUESTIONS.filter((q) => q.category === track.id);
            const qDone = qList.filter((q) => answeredMap[q.id]).length;

            return (
              <button
                key={track.id}
                onClick={() => setActiveTrack(track.id)}
                className="card"
                style={{
                  padding: 14,
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderColor: isSelected ? track.accent : 'var(--border)',
                  boxShadow: isSelected ? `0 0 0 2px ${track.accent}25` : 'var(--shadow-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: 'var(--bg-elevated)'
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: track.bgSoft,
                    color: track.accent,
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0
                  }}
                >
                  <Icon size={20} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>
                    {track.label}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {nDone}/{nList.length} Notes · {qDone}/{qList.length} Qs
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* STUDY NOTES MODE */}
      {mode === 'notes' && (
        <div>
          <div
            className="card"
            style={{
              padding: 14,
              marginBottom: 18,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap'
            }}
          >
            <div className="search-wrap">
              <Search size={16} />
              <input
                className="input"
                placeholder={`Search ${currentTrackObj.label} notes & formulas...`}
                value={noteQuery}
                onChange={(e) => setNoteQuery(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="badge badge-primary">
                {trackNotesDone} / {allTrackNotes.length} Completed
              </span>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => setMode('practice')}
              >
                Practice {currentTrackObj.label} Qs →
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {trackNotes.map((note) => {
              const isDone = completedTopics.includes(note.id);
              return (
                <article
                  key={note.id}
                  className="card"
                  style={{
                    padding: 22,
                    borderLeft: `4px solid ${isDone ? 'var(--success)' : currentTrackObj.accent}`
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 12,
                      flexWrap: 'wrap',
                      marginBottom: 10
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 4 }}>
                        <span className="badge">{note.level}</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {note.readTime}
                        </span>
                      </div>
                      <h3 style={{ margin: 0, fontSize: '1.12rem' }}>{note.title}</h3>
                    </div>

                    <button
                      className={`btn btn-sm ${isDone ? 'btn-success' : 'btn-outline'}`}
                      onClick={() => onToggleTopicComplete(note.id)}
                    >
                      {isDone ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                      {isDone ? 'Completed' : 'Mark Complete'}
                    </button>
                  </div>

                  <p style={{ margin: '0 0 14px', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    {note.summary}
                  </p>

                  <div style={{ marginBottom: 16 }}>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        color: 'var(--text-muted)',
                        marginBottom: 8
                      }}
                    >
                      Key Concepts & Formulas
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {note.keyPoints.map((pt, idx) => (
                        <li key={idx} style={{ fontSize: '0.91rem', color: 'var(--text)' }}>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {note.codeOrExample && (
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 6
                        }}
                      >
                        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                          {note.codeOrExampleTitle}
                        </span>
                        <button
                          className="btn btn-outline btn-sm"
                          style={{ padding: '4px 9px', fontSize: '0.75rem' }}
                          onClick={() => handleCopy(note.id, note.codeOrExample)}
                        >
                          {copiedId === note.id ? <Check size={13} /> : <Copy size={13} />}
                          {copiedId === note.id ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre className="code-box">{note.codeOrExample}</pre>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* PRACTICE QUESTIONS MODE */}
      {mode === 'practice' && (
        <div>
          <div
            className="card"
            style={{
              padding: 14,
              marginBottom: 18,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap'
            }}
          >
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Difficulty:
              </span>
              {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                <button
                  key={diff}
                  className={`btn btn-sm ${difficultyFilter === diff ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setDifficultyFilter(diff)}
                >
                  {diff}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="badge badge-success">
                {trackCorrect}/{trackSolved} Correct ({allTrackQuestions.length} Total)
              </span>
              {trackSolved > 0 && (
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => onResetTrackProgress(activeTrack)}
                >
                  <RotateCcw size={14} /> Reset {currentTrackObj.label}
                </button>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {trackQuestions.map((q, index) => {
              const userRecord = answeredMap[q.id];
              const diffBadgeClass =
                q.difficulty === 'Easy'
                  ? 'badge-success'
                  : q.difficulty === 'Medium'
                  ? 'badge-warning'
                  : 'badge-danger';

              return (
                <div key={q.id} className="card" style={{ padding: 22 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 10,
                      flexWrap: 'wrap'
                    }}
                  >
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span className="badge badge-primary">Q{index + 1}</span>
                      <span className="badge">{q.topic}</span>
                      <span className={`badge ${diffBadgeClass}`}>{q.difficulty}</span>
                      <span className="badge">
                        {q.type === 'coding' ? 'Coding Problem' : 'MCQ'}
                      </span>
                    </div>
                    {userRecord && (
                      <span
                        className={`badge ${
                          userRecord.correct ? 'badge-success' : 'badge-danger'
                        }`}
                      >
                        {userRecord.correct ? 'Solved Correctly' : 'Attempted'}
                      </span>
                    )}
                  </div>

                  <p style={{ margin: '0 0 14px', fontSize: '0.98rem', fontWeight: 600 }}>
                    {q.question}
                  </p>

                  {q.type === 'mcq' ? (
                    <div>
                      <div className="grid-2" style={{ gap: 10 }}>
                        {q.options.map((opt, optIdx) => {
                          let cls = 'mcq-option';
                          if (userRecord) {
                            if (optIdx === q.correctIndex) cls += ' correct';
                            else if (optIdx === userRecord.selectedIndex) cls += ' wrong';
                          }
                          return (
                            <button
                              key={optIdx}
                              className={cls}
                              disabled={Boolean(userRecord)}
                              onClick={() =>
                                onRecordAnswer(q.id, {
                                  selectedIndex: optIdx,
                                  correct: optIdx === q.correctIndex
                                })
                              }
                            >
                              <span
                                style={{
                                  width: 24,
                                  height: 24,
                                  borderRadius: 6,
                                  background: 'var(--bg-muted)',
                                  display: 'grid',
                                  placeItems: 'center',
                                  fontSize: '0.78rem',
                                  fontWeight: 700,
                                  flexShrink: 0
                                }}
                              >
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {userRecord && (
                        <div
                          style={{
                            marginTop: 14,
                            padding: 12,
                            borderRadius: 8,
                            background: 'var(--bg-muted)',
                            fontSize: '0.88rem',
                            color: 'var(--text-secondary)'
                          }}
                        >
                          <strong style={{ color: 'var(--text)' }}>Explanation: </strong>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  ) : (
                    /* CODING QUESTION */
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div style={{ padding: 12, borderRadius: 8, background: 'var(--bg-muted)' }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>
                          EXAMPLES
                        </div>
                        {q.examples.map((ex, i) => (
                          <div
                            key={i}
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: '0.82rem',
                              marginBottom: 2
                            }}
                          >
                            {ex}
                          </div>
                        ))}
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 8 }}>
                          Constraints: {q.constraints.join(' · ')}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() =>
                            setExpandedHints((p) => ({ ...p, [q.id]: !p[q.id] }))
                          }
                        >
                          <Lightbulb size={14} />{' '}
                          {expandedHints[q.id] ? 'Hide Hint' : 'Show Hint'}
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() =>
                            setExpandedSolutions((p) => ({ ...p, [q.id]: !p[q.id] }))
                          }
                        >
                          <Code2 size={14} />{' '}
                          {expandedSolutions[q.id] ? 'Hide Solution' : 'View Optimal Solution'}
                        </button>
                        <button
                          className={`btn btn-sm ${userRecord?.correct ? 'btn-success' : 'btn-primary'}`}
                          style={{ marginLeft: 'auto' }}
                          onClick={() =>
                            onRecordAnswer(q.id, { correct: !userRecord?.correct })
                          }
                        >
                          <CheckCircle2 size={14} />
                          {userRecord?.correct ? 'Solved' : 'Mark as Solved'}
                        </button>
                      </div>

                      {expandedHints[q.id] && (
                        <div
                          style={{
                            padding: 12,
                            borderRadius: 8,
                            background: 'var(--warning-soft)',
                            fontSize: '0.87rem'
                          }}
                        >
                          <strong>Hint: </strong>
                          {q.hint}
                        </div>
                      )}

                      {expandedSolutions[q.id] && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          <div
                            style={{
                              padding: 12,
                              borderRadius: 8,
                              background: 'var(--bg-muted)',
                              fontSize: '0.87rem'
                            }}
                          >
                            <strong>Optimal Approach ({q.complexity}): </strong>
                            {q.approach}
                          </div>
                          <div style={{ position: 'relative' }}>
                            <button
                              className="btn btn-outline btn-sm"
                              style={{
                                position: 'absolute',
                                right: 10,
                                top: 10,
                                background: '#1e293b',
                                color: '#e2e8f0',
                                borderColor: '#334155',
                                padding: '4px 8px',
                                fontSize: '0.74rem'
                              }}
                              onClick={() => handleCopy(q.id, q.solutionCode)}
                            >
                              {copiedId === q.id ? <Check size={12} /> : <Copy size={12} />}
                              {copiedId === q.id ? 'Copied' : 'Copy'}
                            </button>
                            <pre className="code-box">{q.solutionCode}</pre>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TIMED MOCK TEST MODE */}
      {mode === 'mock' && (
        <div className="card" style={{ padding: 26 }}>
          {mockState === 'idle' && (
            <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  background: 'var(--primary-soft)',
                  color: 'var(--primary)',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 14px'
                }}
              >
                <Timer size={28} />
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: '1.3rem' }}>
                Placement Mock Assessment Simulator
              </h3>
              <p style={{ margin: '0 0 20px', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Test your speed and accuracy under timed exam conditions with instant scorecard and
                detailed explanations.
              </p>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 10,
                  marginBottom: 22,
                  flexWrap: 'wrap'
                }}
              >
                <button
                  className={`btn btn-sm ${mockScope === 'all' ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setMockScope('all')}
                >
                  Mixed Full Test (All Tracks · 10 Qs)
                </button>
                <button
                  className={`btn btn-sm ${mockScope === 'track' ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setMockScope('track')}
                >
                  {currentTrackObj.label} Only
                </button>
              </div>

              <button className="btn btn-primary" onClick={startMockTest}>
                <Play size={16} /> Start Timed Mock Test
              </button>

              {mockAttempts.length > 0 && (
                <div style={{ marginTop: 24, textAlign: 'left' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
                    RECENT MOCK ATTEMPTS
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {mockAttempts.slice(0, 5).map((att) => (
                      <div
                        key={att.id}
                        style={{
                          padding: '10px 14px',
                          borderRadius: 8,
                          background: 'var(--bg-muted)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '0.85rem'
                        }}
                      >
                        <span>
                          <strong>{att.scope}</strong> · {new Date(att.submittedAt).toLocaleString()}
                        </span>
                        <span className="badge badge-primary">
                          {att.score}/{att.total} ({att.percentage}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {mockState === 'running' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  marginBottom: 18,
                  borderBottom: '1px solid var(--border)',
                  flexWrap: 'wrap',
                  gap: 10
                }}
              >
                <div>
                  <h3 style={{ margin: 0 }}>
                    Mock Test In Progress ({Object.keys(mockAnswers).length}/{mockQuestions.length}{' '}
                    Answered)
                  </h3>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span
                    className={`badge ${secondsLeft < 60 ? 'badge-danger' : 'badge-warning'}`}
                    style={{ fontSize: '0.9rem', padding: '6px 12px' }}
                  >
                    <Timer size={15} /> {formatTime(secondsLeft)}
                  </span>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={finishMockTest}
                  >
                    Submit Test
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {mockQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    style={{
                      padding: 16,
                      borderRadius: 10,
                      border: '1px solid var(--border)'
                    }}
                  >
                    <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                      <span className="badge badge-primary">Q{idx + 1}</span>
                      <span className="badge">{q.category.toUpperCase()}</span>
                      <span className="badge">{q.topic}</span>
                    </div>
                    <p style={{ margin: '0 0 12px', fontWeight: 600 }}>{q.question}</p>
                    <div className="grid-2" style={{ gap: 8 }}>
                      {q.options.map((opt, optIdx) => {
                        const selected = mockAnswers[q.id] === optIdx;
                        return (
                          <button
                            key={optIdx}
                            className="mcq-option"
                            style={{
                              borderColor: selected ? 'var(--primary)' : 'var(--border)',
                              background: selected ? 'var(--primary-soft)' : 'var(--bg-elevated)',
                              fontWeight: selected ? 600 : 400
                            }}
                            onClick={() =>
                              setMockAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                          >
                            <strong>{String.fromCharCode(65 + optIdx)}.</strong> {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mockState === 'submitted' && (() => {
            const score = mockQuestions.filter(
              (q) => mockAnswers[q.id] === q.correctIndex
            ).length;
            const pct = mockQuestions.length
              ? Math.round((score / mockQuestions.length) * 100)
              : 0;

            return (
              <div>
                <div
                  style={{
                    padding: 20,
                    borderRadius: 12,
                    background: 'var(--primary-soft)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 14,
                    marginBottom: 20
                  }}
                >
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <Award size={34} color="var(--primary)" />
                    <div>
                      <h3 style={{ margin: 0 }}>
                        Mock Score: {score} / {mockQuestions.length} ({pct}%)
                      </h3>
                      <p style={{ margin: '2px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        {pct >= 75
                          ? 'Strong placement readiness! Keep sharpening speed.'
                          : 'Review the explanations below and revisit weak note topics.'}
                      </p>
                    </div>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => setMockState('idle')}>
                    Take Another Mock
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {mockQuestions.map((q, idx) => {
                    const chosen = mockAnswers[q.id];
                    const isRight = chosen === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        style={{
                          padding: 16,
                          borderRadius: 10,
                          border: `1px solid ${isRight ? 'var(--success)' : 'var(--danger)'}`
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                          <strong>
                            Q{idx + 1}. {q.question}
                          </strong>
                          <span className={`badge ${isRight ? 'badge-success' : 'badge-danger'}`}>
                            {isRight ? 'Correct' : chosen === undefined ? 'Skipped' : 'Incorrect'}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 6 }}>
                          Your answer:{' '}
                          <strong>
                            {chosen !== undefined ? q.options[chosen] : 'None'}
                          </strong>{' '}
                          · Correct answer: <strong>{q.options[q.correctIndex]}</strong>
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                          {q.explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}

import React from 'react';
import {
  Briefcase,
  BookOpen,
  Building2,
  ArrowRight,
  CheckCircle2,
  Bookmark,
  Target,
  TrendingUp,
  Code2,
  Calculator,
  Cpu,
  MessageSquareHeart
} from 'lucide-react';
import { PREP_TRACKS, PREP_NOTES } from '../data/prepNotesData';
import { PRACTICE_QUESTIONS } from '../data/prepQuestionsData';

const TRACK_ICONS = {
  aptitude: Calculator,
  dsa: Code2,
  technical: Cpu,
  hr: MessageSquareHeart
};

export default function DashboardView({
  jobs,
  applications,
  savedJobIds,
  completedTopics,
  answeredMap,
  companies,
  onNavigate,
  onOpenJob,
  onOpenCompany,
  onOpenPrepTrack
}) {
  const totalNotes = Object.values(PREP_NOTES).flat().length;
  const totalQuestions = PRACTICE_QUESTIONS.length;
  const answeredValues = Object.values(answeredMap);
  const correctCount = answeredValues.filter((a) => a.correct).length;
  const accuracy = answeredValues.length
    ? Math.round((correctCount / answeredValues.length) * 100)
    : 0;

  const featuredJobs = jobs.filter((j) => j.featured).slice(0, 3);
  const spotlightCompanies = companies.slice(0, 4);

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-banner">
        <div>
          <span
            className="badge"
            style={{
              background: 'rgba(255,255,255,0.16)',
              color: '#fff',
              borderColor: 'rgba(255,255,255,0.25)',
              marginBottom: 12
            }}
          >
            All-in-One Career & Placement Suite
          </span>
          <h1>Land Your Next Tech Offer — Prepare Smarter, Apply Faster.</h1>
          <p>
            Browse curated fresher & early-career openings, study structured notes with practice
            quizzes across Aptitude, DSA, Technical & HR, and inspect exact hiring patterns of top
            recruiters.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              className="btn"
              style={{ background: '#fff', color: '#312e81' }}
              onClick={() => onNavigate('jobs')}
            >
              <Briefcase size={16} /> Explore {jobs.length} Open Jobs
            </button>
            <button
              className="btn"
              style={{
                background: 'rgba(255,255,255,0.15)',
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.3)'
              }}
              onClick={() => onNavigate('prep')}
            >
              <BookOpen size={16} /> Start Preparing
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="hero-stat-box">
            <div className="hero-stat-val">{applications.length}</div>
            <div className="hero-stat-lbl">Jobs Applied</div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-val">{savedJobIds.length}</div>
            <div className="hero-stat-lbl">Saved Openings</div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-val">
              {completedTopics.length}/{totalNotes}
            </div>
            <div className="hero-stat-lbl">Study Notes Done</div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-val">
              {answeredValues.length}/{totalQuestions}
            </div>
            <div className="hero-stat-lbl">
              Practice Solved {answeredValues.length > 0 ? `(${accuracy}% acc)` : ''}
            </div>
          </div>
        </div>
      </section>

      {/* Preparation Tracks */}
      <div className="section-head">
        <div>
          <h2>Preparation Hub</h2>
          <p>Structured study notes, formulas, code templates, and interactive practice questions</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => onNavigate('prep')}>
          Open Full Hub <ArrowRight size={15} />
        </button>
      </div>

      <div className="grid-4" style={{ marginBottom: 32 }}>
        {PREP_TRACKS.map((track) => {
          const Icon = TRACK_ICONS[track.id];
          const trackNotes = PREP_NOTES[track.id] || [];
          const doneCount = trackNotes.filter((n) => completedTopics.includes(n.id)).length;
          const pct = trackNotes.length ? Math.round((doneCount / trackNotes.length) * 100) : 0;
          const qCount = PRACTICE_QUESTIONS.filter((q) => q.category === track.id).length;

          return (
            <div
              key={track.id}
              className="card"
              style={{ padding: 18, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 12 }}
              onClick={() => onOpenPrepTrack(track.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: track.bgSoft,
                    color: track.accent,
                    display: 'grid',
                    placeItems: 'center'
                  }}
                >
                  <Icon size={20} />
                </div>
                <span className="badge">{qCount} Qs</span>
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: '1.02rem' }}>{track.label}</h3>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  {track.subtitle}
                </p>
              </div>
              <div style={{ marginTop: 'auto' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                    marginBottom: 6
                  }}
                >
                  <span>
                    {doneCount}/{trackNotes.length} notes read
                  </span>
                  <span>{pct}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${pct}%`, background: track.accent }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Featured Jobs */}
      <div className="section-head">
        <div>
          <h2>Featured Job Openings</h2>
          <p>Latest fresher, internship, and early-career opportunities</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => onNavigate('jobs')}>
          Browse All {jobs.length} Jobs <ArrowRight size={15} />
        </button>
      </div>

      <div className="grid-3" style={{ marginBottom: 32 }}>
        {featuredJobs.map((job) => {
          const isApplied = applications.some((a) => a.jobId === job.id);
          const isSaved = savedJobIds.includes(job.id);
          return (
            <div
              key={job.id}
              className="card"
              style={{ padding: 18, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 12 }}
              onClick={() => onOpenJob(job.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div className="company-avatar" style={{ background: job.logoColor }}>
                    {job.logoText}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{job.title}</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {job.company} · {job.location}
                    </div>
                  </div>
                </div>
                {isSaved && <Bookmark size={16} color="var(--primary)" fill="var(--primary)" />}
              </div>

              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className="badge badge-primary">{job.salary}</span>
                <span className="badge">{job.workMode}</span>
                <span className="badge">{job.experience}</span>
              </div>

              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 'auto' }}>
                {job.skills.slice(0, 3).map((s) => (
                  <span key={s} className="badge" style={{ fontSize: '0.73rem' }}>
                    {s}
                  </span>
                ))}
                {isApplied && (
                  <span className="badge badge-success" style={{ marginLeft: 'auto' }}>
                    <CheckCircle2 size={12} /> Applied
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Companies Hiring Process */}
      <div className="section-head">
        <div>
          <h2>Company Hiring Blueprints</h2>
          <p>Exam patterns, eligibility cutoffs, round breakdowns, and exact syllabi</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => onNavigate('companies')}>
          View All {companies.length} Companies <ArrowRight size={15} />
        </button>
      </div>

      <div className="grid-4">
        {spotlightCompanies.map((c) => (
          <div
            key={c.id}
            className="card"
            style={{ padding: 18, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 10 }}
            onClick={() => onOpenCompany(c.id)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="company-avatar" style={{ background: c.color }}>
                {c.shortCode}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{c.name}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.category}</div>
              </div>
            </div>
            <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
              {c.rounds.length} Rounds · {c.roles[0]?.ctc}
              {c.roles.length > 1 ? ` – ${c.roles[c.roles.length - 1]?.ctc}` : ''}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, marginTop: 'auto' }}>
              <Target size={14} /> View Exam Pattern & Syllabus
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

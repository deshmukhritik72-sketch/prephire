import React, { useMemo, useState } from 'react';
import {
  Search,
  Building2,
  GraduationCap,
  FileSpreadsheet,
  ListChecks,
  Lightbulb,
  BookOpen,
  Briefcase,
  ArrowRight
} from 'lucide-react';

export default function CompaniesView({
  companies,
  selectedCompanyId,
  setSelectedCompanyId,
  jobs,
  onOpenJob,
  onOpenPrepTrack
}) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredCompanies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return companies.filter((c) => {
      if (categoryFilter !== 'All' && c.category !== categoryFilter) return false;
      if (q) {
        const hay = [
          c.name,
          c.category,
          c.hiringMode,
          ...c.roles.map((r) => r.title),
          ...c.syllabus.aptitude,
          ...c.syllabus.coding,
          ...c.syllabus.technical
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [companies, query, categoryFilter]);

  const activeCompany =
    filteredCompanies.find((c) => c.id === selectedCompanyId) ||
    filteredCompanies[0] ||
    null;

  const companyJobs = activeCompany
    ? jobs.filter((j) => j.companyId === activeCompany.id)
    : [];

  return (
    <div>
      <div className="section-head">
        <div>
          <h2>Companies Hiring Process & Exam Blueprints</h2>
          <p>
            Inspect exact exam patterns, round-by-round selection stages, eligibility cutoffs, and
            syllabi
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div
        className="card"
        style={{
          padding: 14,
          marginBottom: 20,
          display: 'flex',
          gap: 10,
          flexWrap: 'wrap',
          alignItems: 'center'
        }}
      >
        <div className="search-wrap">
          <Search size={16} />
          <input
            className="input"
            placeholder="Search company (TCS, Amazon, Zoho, Infosys) or topic..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="tabs">
          {['All', 'Service-Based', 'Product-Based', 'Fintech & Unicorn'].map((cat) => (
            <button
              key={cat}
              className={`tab-btn ${categoryFilter === cat ? 'active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredCompanies.length === 0 ? (
        <div className="card" style={{ padding: 48, textAlign: 'center' }}>
          <Building2 size={32} color="var(--text-muted)" style={{ marginBottom: 10 }} />
          <h3 style={{ margin: '0 0 6px' }}>No matching companies found</h3>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setQuery('');
              setCategoryFilter('All');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="jobs-layout" style={{ gridTemplateColumns: '320px 1fr' }}>
          {/* Company Sidebar Selector */}
          <div className="jobs-list">
            {filteredCompanies.map((c) => {
              const isSelected = activeCompany?.id === c.id;
              return (
                <div
                  key={c.id}
                  className={`card job-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedCompanyId(c.id)}
                >
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <div className="company-avatar" style={{ background: c.color }}>
                      {c.shortCode}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{c.name}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {c.category} · {c.rounds.length} Rounds
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
                    {c.roles.slice(0, 2).map((r) => (
                      <span key={r.title} className="badge" style={{ fontSize: '0.72rem' }}>
                        {r.title}: {r.ctc}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Company Detailed Blueprint */}
          {activeCompany && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Header Card */}
              <div className="card" style={{ padding: 24 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 14,
                    flexWrap: 'wrap',
                    marginBottom: 14
                  }}
                >
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div
                      className="company-avatar"
                      style={{
                        width: 56,
                        height: 56,
                        fontSize: '1.05rem',
                        background: activeCompany.color
                      }}
                    >
                      {activeCompany.shortCode}
                    </div>
                    <div>
                      <h3 style={{ margin: '0 0 4px', fontSize: '1.3rem' }}>
                        {activeCompany.name}
                      </h3>
                      <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {activeCompany.tagline}
                      </p>
                    </div>
                  </div>

                  <span className="badge badge-primary">{activeCompany.hiringMode}</span>
                </div>

                {/* Roles & CTC */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {activeCompany.roles.map((r) => (
                    <div
                      key={r.title}
                      style={{
                        padding: '10px 14px',
                        borderRadius: 10,
                        background: 'var(--bg-muted)',
                        border: '1px solid var(--border)'
                      }}
                    >
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {r.title}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--primary)' }}>
                        {r.ctc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Eligibility Criteria */}
              <div className="card" style={{ padding: 22 }}>
                <h4 style={{ margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <GraduationCap size={18} color="var(--primary)" /> Eligibility Criteria
                </h4>
                <div className="grid-3" style={{ gap: 12 }}>
                  {[
                    ['Degree / Stream', activeCompany.eligibility.degree],
                    ['10th Marks', activeCompany.eligibility.tenth],
                    ['12th / Diploma', activeCompany.eligibility.twelfth],
                    ['Graduation Cutoff', activeCompany.eligibility.graduation],
                    ['Active Backlogs', activeCompany.eligibility.backlogs],
                    ['Education Gap', activeCompany.eligibility.gapYear]
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      style={{
                        padding: 12,
                        borderRadius: 8,
                        background: 'var(--bg-muted)'
                      }}
                    >
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                        {label}
                      </div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 600, marginTop: 3 }}>
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exam Pattern Table */}
              <div className="card" style={{ padding: 22 }}>
                <h4 style={{ margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FileSpreadsheet size={18} color="var(--primary)" /> Online Assessment / Exam Pattern
                </h4>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Section</th>
                        <th>Questions</th>
                        <th>Duration</th>
                        <th>Pattern / Marking</th>
                        <th>Difficulty</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeCompany.examPattern.map((row, idx) => (
                        <tr key={idx}>
                          <td style={{ fontWeight: 600 }}>{row.section}</td>
                          <td>{row.questions}</td>
                          <td>{row.duration}</td>
                          <td>{row.marks}</td>
                          <td>
                            <span className="badge">{row.difficulty}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Hiring Rounds Timeline */}
              <div className="card" style={{ padding: 22 }}>
                <h4 style={{ margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <ListChecks size={18} color="var(--primary)" /> Selection Rounds Breakdown
                </h4>
                <div>
                  {activeCompany.rounds.map((rd, idx) => (
                    <div key={idx} className="round-step">
                      <span className="round-dot" />
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: '0.96rem' }}>{rd.name}</strong>
                        <span className="badge">{rd.duration}</span>
                      </div>
                      <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        {rd.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed Syllabus */}
              <div className="card" style={{ padding: 22 }}>
                <h4 style={{ margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <BookOpen size={18} color="var(--primary)" /> Complete Syllabus
                </h4>
                <div className="grid-3" style={{ gap: 14 }}>
                  <div style={{ padding: 14, borderRadius: 10, background: 'var(--bg-muted)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 8 }}>
                      Aptitude & Reasoning
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {activeCompany.syllabus.aptitude.map((t, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ padding: 14, borderRadius: 10, background: 'var(--bg-muted)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 8 }}>
                      Coding & DSA
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {activeCompany.syllabus.coding.map((t, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ padding: 14, borderRadius: 10, background: 'var(--bg-muted)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 8 }}>
                      Technical & Behavioral
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {activeCompany.syllabus.technical.map((t, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Insider Tips + Quick Links */}
              <div className="card" style={{ padding: 22 }}>
                <h4 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Lightbulb size={18} color="var(--warning)" /> Preparation Strategy & Tips
                </h4>
                <ul style={{ margin: '0 0 16px', paddingLeft: 18, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {activeCompany.tips.map((tip, i) => (
                    <li key={i} style={{ marginBottom: 5 }}>{tip}</li>
                  ))}
                </ul>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Jump to Prep Track:
                  </span>
                  {activeCompany.prepFocus.map((trackId) => (
                    <button
                      key={trackId}
                      className="btn btn-outline btn-sm"
                      onClick={() => onOpenPrepTrack(trackId)}
                    >
                      {trackId.toUpperCase()} Notes & Qs <ArrowRight size={13} />
                    </button>
                  ))}

                  {companyJobs.length > 0 && (
                    <button
                      className="btn btn-primary btn-sm"
                      style={{ marginLeft: 'auto' }}
                      onClick={() => onOpenJob(companyJobs[0].id)}
                    >
                      <Briefcase size={14} /> View {companyJobs.length} Open Role
                      {companyJobs.length > 1 ? 's' : ''} at {activeCompany.shortCode}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

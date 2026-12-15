import React, { useMemo, useState } from 'react';
import {
  Search,
  MapPin,
  Briefcase,
  Bookmark,
  CheckCircle2,
  Building2,
  Plus,
  Clock,
  DollarSign,
  GraduationCap,
  X,
  ExternalLink
} from 'lucide-react';

export default function JobPortalView({
  jobs,
  selectedJobId,
  setSelectedJobId,
  savedJobIds,
  onToggleSave,
  applications,
  onApplyJob,
  onUpdateApplicationStatus,
  onWithdrawApplication,
  onPostJob,
  onOpenCompany
}) {
  const [subTab, setSubTab] = useState('browse'); // 'browse' | 'applied' | 'saved'
  const [query, setQuery] = useState('');
  const [expFilter, setExpFilter] = useState('All');
  const [modeFilter, setModeFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('latest');

  const [applyModalJob, setApplyModalJob] = useState(null);
  const [showPostModal, setShowPostModal] = useState(false);

  const [appForm, setAppForm] = useState({
    fullName: '',
    email: '',
    college: '',
    cgpa: '',
    resumeUrl: '',
    note: ''
  });

  const [postForm, setPostForm] = useState({
    title: '',
    company: '',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    jobType: 'Full-Time',
    experience: 'Fresher (0-1 yrs)',
    salary: '₹10 - ₹14 LPA',
    salaryNumeric: 12,
    skills: 'React, JavaScript, DSA',
    eligibility: 'B.E / B.Tech / MCA, 6.5+ CGPA',
    description: ''
  });

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = jobs.filter((job) => {
      if (subTab === 'saved' && !savedJobIds.includes(job.id)) return false;
      if (subTab === 'applied' && !applications.some((a) => a.jobId === job.id)) return false;

      if (expFilter !== 'All' && job.experience !== expFilter) return false;
      if (modeFilter !== 'All' && job.workMode !== modeFilter) return false;
      if (typeFilter !== 'All' && job.jobType !== typeFilter) return false;

      if (q) {
        const hay = [
          job.title,
          job.company,
          job.location,
          ...job.skills
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'latest') {
      list = [...list].sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    } else if (sortBy === 'salary') {
      list = [...list].sort((a, b) => b.salaryNumeric - a.salaryNumeric);
    }
    return list;
  }, [jobs, subTab, savedJobIds, applications, expFilter, modeFilter, typeFilter, query, sortBy]);

  const activeJob =
    filteredJobs.find((j) => j.id === selectedJobId) || filteredJobs[0] || null;

  const activeApplication = activeJob
    ? applications.find((a) => a.jobId === activeJob.id)
    : null;

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    if (!applyModalJob || !appForm.fullName.trim() || !appForm.email.trim()) return;
    onApplyJob(applyModalJob.id, appForm);
    setApplyModalJob(null);
    setAppForm({
      fullName: '',
      email: '',
      college: '',
      cgpa: '',
      resumeUrl: '',
      note: ''
    });
  };

  const handleSubmitNewJob = (e) => {
    e.preventDefault();
    if (!postForm.title.trim() || !postForm.company.trim()) return;
    const newJob = {
      id: `job-${Date.now()}`,
      title: postForm.title.trim(),
      company: postForm.company.trim(),
      companyId: null,
      logoText: postForm.company.trim().slice(0, 2).toUpperCase(),
      logoColor: '#4F46E5',
      location: postForm.location.trim() || 'Remote',
      workMode: postForm.workMode,
      jobType: postForm.jobType,
      experience: postForm.experience,
      salary: postForm.salary.trim() || 'Competitive',
      salaryNumeric: Number(postForm.salaryNumeric) || 10,
      postedDaysAgo: 0,
      deadline: '2027-02-01',
      skills: postForm.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      eligibility: postForm.eligibility.trim(),
      description:
        postForm.description.trim() ||
        'Exciting engineering opportunity posted via PrepHire community board.',
      responsibilities: [
        'Build scalable features and collaborate across product engineering squads.',
        'Write clean, well-tested code and participate in peer code reviews.'
      ],
      requirements: [
        'Strong problem-solving and programming fundamentals.',
        'Good communication and willingness to learn quickly.'
      ],
      perks: ['Flexible schedule', 'Learning allowance'],
      featured: false
    };
    onPostJob(newJob);
    setShowPostModal(false);
    setSubTab('browse');
    setSelectedJobId(newJob.id);
    setPostForm({
      title: '',
      company: '',
      location: 'Bengaluru, India',
      workMode: 'Hybrid',
      jobType: 'Full-Time',
      experience: 'Fresher (0-1 yrs)',
      salary: '₹10 - ₹14 LPA',
      salaryNumeric: 12,
      skills: 'React, JavaScript, DSA',
      eligibility: 'B.E / B.Tech / MCA, 6.5+ CGPA',
      description: ''
    });
  };

  return (
    <div>
      {/* Header + Sub-tabs */}
      <div className="section-head">
        <div>
          <h2>Job Portal & Application Tracker</h2>
          <p>Discover fresher, internship, and tech openings — apply & track your status</p>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="tabs">
            <button
              className={`tab-btn ${subTab === 'browse' ? 'active' : ''}`}
              onClick={() => setSubTab('browse')}
            >
              All Jobs ({jobs.length})
            </button>
            <button
              className={`tab-btn ${subTab === 'applied' ? 'active' : ''}`}
              onClick={() => setSubTab('applied')}
            >
              Applied ({applications.length})
            </button>
            <button
              className={`tab-btn ${subTab === 'saved' ? 'active' : ''}`}
              onClick={() => setSubTab('saved')}
            >
              Saved ({savedJobIds.length})
            </button>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => setShowPostModal(true)}>
            <Plus size={15} /> Post a Job
          </button>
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
            placeholder="Search role, company, skill (e.g. React, TCS, Python)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <select
          className="select"
          style={{ width: 'auto', minWidth: 150 }}
          value={expFilter}
          onChange={(e) => setExpFilter(e.target.value)}
          aria-label="Experience Filter"
        >
          <option value="All">All Experience</option>
          <option value="Intern">Intern</option>
          <option value="Fresher (0-1 yrs)">Fresher (0-1 yrs)</option>
          <option value="1-3 Years">1-3 Years</option>
        </select>

        <select
          className="select"
          style={{ width: 'auto', minWidth: 135 }}
          value={modeFilter}
          onChange={(e) => setModeFilter(e.target.value)}
          aria-label="Work Mode Filter"
        >
          <option value="All">All Modes</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="On-Site">On-Site</option>
        </select>

        <select
          className="select"
          style={{ width: 'auto', minWidth: 135 }}
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          aria-label="Job Type Filter"
        >
          <option value="All">All Types</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Internship">Internship</option>
        </select>

        <select
          className="select"
          style={{ width: 'auto', minWidth: 150 }}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort Jobs"
        >
          <option value="latest">Sort: Most Recent</option>
          <option value="salary">Sort: Highest Package</option>
        </select>
      </div>

      {/* Empty State */}
      {filteredJobs.length === 0 ? (
        <div className="card" style={{ padding: 48, textAlign: 'center' }}>
          <Briefcase size={34} color="var(--text-muted)" style={{ marginBottom: 10 }} />
          <h3 style={{ margin: '0 0 6px' }}>No matching jobs found</h3>
          <p style={{ margin: '0 0 16px', color: 'var(--text-muted)' }}>
            {subTab === 'applied'
              ? 'You haven’t applied to any jobs yet. Browse openings and submit your first application!'
              : subTab === 'saved'
              ? 'No saved jobs yet. Click the bookmark icon on any listing to save it for later.'
              : 'Try clearing your search query or adjusting the filters.'}
          </p>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSubTab('browse');
              setQuery('');
              setExpFilter('All');
              setModeFilter('All');
              setTypeFilter('All');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="jobs-layout">
          {/* Left Job List */}
          <div className="jobs-list">
            {filteredJobs.map((job) => {
              const isSelected = activeJob?.id === job.id;
              const isSaved = savedJobIds.includes(job.id);
              const app = applications.find((a) => a.jobId === job.id);

              return (
                <div
                  key={job.id}
                  className={`card job-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedJobId(job.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <div className="company-avatar" style={{ background: job.logoColor }}>
                        {job.logoText}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.97rem' }}>{job.title}</div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                          {job.company} · {job.location}
                        </div>
                      </div>
                    </div>
                    <button
                      className="icon-btn"
                      style={{ width: 32, height: 32 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(job.id);
                      }}
                      title={isSaved ? 'Remove bookmark' : 'Save job'}
                    >
                      <Bookmark
                        size={15}
                        color={isSaved ? 'var(--primary)' : 'currentColor'}
                        fill={isSaved ? 'var(--primary)' : 'none'}
                      />
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
                    <span className="badge badge-primary">{job.salary}</span>
                    <span className="badge">{job.workMode}</span>
                    <span className="badge">{job.jobType}</span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: 12,
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)'
                    }}
                  >
                    <span>
                      {job.postedDaysAgo === 0 ? 'Posted today' : `${job.postedDaysAgo}d ago`} ·{' '}
                      {job.experience}
                    </span>
                    {app && (
                      <span className="badge badge-success">
                        <CheckCircle2 size={12} /> {app.status}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          {activeJob && (
            <div className="card job-detail-sticky">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 14,
                  flexWrap: 'wrap',
                  paddingBottom: 18,
                  borderBottom: '1px solid var(--border)'
                }}
              >
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div
                    className="company-avatar"
                    style={{ width: 54, height: 54, fontSize: '1rem', background: activeJob.logoColor }}
                  >
                    {activeJob.logoText}
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 4px', fontSize: '1.25rem' }}>{activeJob.title}</h3>
                    <div
                      style={{
                        display: 'flex',
                        gap: 12,
                        flexWrap: 'wrap',
                        fontSize: '0.86rem',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Building2 size={14} /> {activeJob.company}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={14} /> {activeJob.location} ({activeJob.workMode})
                      </span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => onToggleSave(activeJob.id)}
                  >
                    <Bookmark
                      size={15}
                      color={savedJobIds.includes(activeJob.id) ? 'var(--primary)' : 'currentColor'}
                      fill={savedJobIds.includes(activeJob.id) ? 'var(--primary)' : 'none'}
                    />
                    {savedJobIds.includes(activeJob.id) ? 'Saved' : 'Save'}
                  </button>

                  {activeApplication ? (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => onWithdrawApplication(activeJob.id)}
                      title="Click to withdraw application"
                    >
                      <CheckCircle2 size={15} /> Applied ({activeApplication.status})
                    </button>
                  ) : (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => setApplyModalJob(activeJob)}
                    >
                      Apply Now
                    </button>
                  )}
                </div>
              </div>

              {/* Meta Summary */}
              <div
                className="grid-3"
                style={{ margin: '18px 0', gap: 12 }}
              >
                <div style={{ padding: 12, borderRadius: 10, background: 'var(--bg-muted)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <DollarSign size={13} /> Compensation
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', marginTop: 2 }}>
                    {activeJob.salary}
                  </div>
                </div>
                <div style={{ padding: 12, borderRadius: 10, background: 'var(--bg-muted)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Briefcase size={13} /> Experience & Type
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', marginTop: 2 }}>
                    {activeJob.experience} · {activeJob.jobType}
                  </div>
                </div>
                <div style={{ padding: 12, borderRadius: 10, background: 'var(--bg-muted)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={13} /> Apply Deadline
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', marginTop: 2 }}>
                    {activeJob.deadline}
                  </div>
                </div>
              </div>

              {/* Eligibility & Hiring Process Link */}
              <div
                style={{
                  padding: 14,
                  borderRadius: 10,
                  background: 'var(--primary-soft)',
                  marginBottom: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ fontSize: '0.86rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 5 }}>
                    <GraduationCap size={15} /> Eligibility Criteria
                  </div>
                  <div style={{ color: 'var(--text)', marginTop: 2 }}>{activeJob.eligibility}</div>
                </div>
                {activeJob.companyId && (
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onOpenCompany(activeJob.companyId)}
                  >
                    Hiring Process <ExternalLink size={13} />
                  </button>
                )}
              </div>

              {/* Description & Lists */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <h4 style={{ margin: '0 0 6px' }}>About the Role</h4>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    {activeJob.description}
                  </p>
                </div>

                <div>
                  <h4 style={{ margin: '0 0 8px' }}>Key Responsibilities</h4>
                  <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {activeJob.responsibilities.map((r, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 style={{ margin: '0 0 8px' }}>Requirements</h4>
                  <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {activeJob.requirements.map((r, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 style={{ margin: '0 0 8px' }}>Required Skills</h4>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {activeJob.skills.map((skill) => (
                      <span key={skill} className="badge badge-primary">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {activeApplication && (
                  <div
                    style={{
                      padding: 14,
                      borderRadius: 10,
                      border: '1px solid var(--success)',
                      background: 'var(--success-soft)',
                      fontSize: '0.86rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                      flexWrap: 'wrap'
                    }}
                  >
                    <div>
                      <strong>Application Submitted:</strong> {activeApplication.fullName} (
                      {activeApplication.email}) on {activeApplication.appliedAt}.
                      {activeApplication.college && ` · ${activeApplication.college}`}
                    </div>
                    <select
                      className="select"
                      style={{ width: 'auto', fontSize: '0.8rem', padding: '5px 10px' }}
                      value={activeApplication.status}
                      onChange={(e) =>
                        onUpdateApplicationStatus?.(activeJob.id, e.target.value)
                      }
                      aria-label="Update application status"
                    >
                      <option value="Applied">Applied</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Interview Scheduled">Interview Scheduled</option>
                      <option value="Offer Received">Offer Received</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Apply Modal */}
      {applyModalJob && (
        <div className="modal-backdrop" onClick={() => setApplyModalJob(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <h3 style={{ margin: 0 }}>Apply to {applyModalJob.company}</h3>
                <p style={{ margin: '2px 0 0', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  {applyModalJob.title} · {applyModalJob.salary}
                </p>
              </div>
              <button className="icon-btn" onClick={() => setApplyModalJob(null)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmitApplication} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                  Full Name *
                </label>
                <input
                  className="input"
                  required
                  placeholder="e.g. Aarav Sharma"
                  value={appForm.fullName}
                  onChange={(e) => setAppForm({ ...appForm, fullName: e.target.value })}
                />
              </div>
              <div className="grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="input"
                    required
                    placeholder="aarav@college.edu"
                    value={appForm.email}
                    onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                    Current CGPA / %
                  </label>
                  <input
                    className="input"
                    placeholder="e.g. 8.4 CGPA"
                    value={appForm.cgpa}
                    onChange={(e) => setAppForm({ ...appForm, cgpa: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                  College / Current Organization
                </label>
                <input
                  className="input"
                  placeholder="e.g. NIT Trichy — B.Tech CSE (2026)"
                  value={appForm.college}
                  onChange={(e) => setAppForm({ ...appForm, college: e.target.value })}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                  Resume / Portfolio Link
                </label>
                <input
                  className="input"
                  placeholder="https://drive.google.com/... or GitHub URL"
                  value={appForm.resumeUrl}
                  onChange={(e) => setAppForm({ ...appForm, resumeUrl: e.target.value })}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                  Why are you a strong fit? (Optional)
                </label>
                <textarea
                  className="textarea"
                  rows={3}
                  placeholder="Highlight relevant projects, internships, or DSA achievements..."
                  value={appForm.note}
                  onChange={(e) => setAppForm({ ...appForm, note: e.target.value })}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
                <button type="button" className="btn btn-outline" onClick={() => setApplyModalJob(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Post Job Modal */}
      {showPostModal && (
        <div className="modal-backdrop" onClick={() => setShowPostModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0 }}>Post a New Job Opening</h3>
              <button className="icon-btn" onClick={() => setShowPostModal(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmitNewJob} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                    Job Title *
                  </label>
                  <input
                    className="input"
                    required
                    placeholder="e.g. Backend Engineer"
                    value={postForm.title}
                    onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                    Company Name *
                  </label>
                  <input
                    className="input"
                    required
                    placeholder="e.g. Swiggy"
                    value={postForm.company}
                    onChange={(e) => setPostForm({ ...postForm, company: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid-3">
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                    Location
                  </label>
                  <input
                    className="input"
                    value={postForm.location}
                    onChange={(e) => setPostForm({ ...postForm, location: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                    Work Mode
                  </label>
                  <select
                    className="select"
                    value={postForm.workMode}
                    onChange={(e) => setPostForm({ ...postForm, workMode: e.target.value })}
                  >
                    <option value="Hybrid">Hybrid</option>
                    <option value="Remote">Remote</option>
                    <option value="On-Site">On-Site</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                    Job Type
                  </label>
                  <select
                    className="select"
                    value={postForm.jobType}
                    onChange={(e) => setPostForm({ ...postForm, jobType: e.target.value })}
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
              </div>
              <div className="grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                    Experience Level
                  </label>
                  <select
                    className="select"
                    value={postForm.experience}
                    onChange={(e) => setPostForm({ ...postForm, experience: e.target.value })}
                  >
                    <option value="Intern">Intern</option>
                    <option value="Fresher (0-1 yrs)">Fresher (0-1 yrs)</option>
                    <option value="1-3 Years">1-3 Years</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                    Salary / Stipend Display
                  </label>
                  <input
                    className="input"
                    value={postForm.salary}
                    onChange={(e) => setPostForm({ ...postForm, salary: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                  Skills (comma separated)
                </label>
                <input
                  className="input"
                  value={postForm.skills}
                  onChange={(e) => setPostForm({ ...postForm, skills: e.target.value })}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                  Role Description
                </label>
                <textarea
                  className="textarea"
                  rows={3}
                  placeholder="Describe the team, tech stack, and expectations..."
                  value={postForm.description}
                  onChange={(e) => setPostForm({ ...postForm, description: e.target.value })}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowPostModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Publish Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import DashboardView from './components/DashboardView';
import JobPortalView from './components/JobPortalView';
import PreparationView from './components/PreparationView';
import CompaniesView from './components/CompaniesView';
import { INITIAL_JOBS } from './data/jobsData';
import { COMPANIES_DATA } from './data/companiesData';
import { PREP_NOTES } from './data/prepNotesData';
import { PRACTICE_QUESTIONS } from './data/prepQuestionsData';
import { api } from './api/client';

function readStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState(() => readStored('prephire_theme', 'dark'));
  const [apiConnected, setApiConnected] = useState(false);

  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [selectedJobId, setSelectedJobId] = useState(INITIAL_JOBS[0].id);
  const [savedJobIds, setSavedJobIds] = useState([]);
  const [applications, setApplications] = useState([]);

  const [activePrepTrack, setActivePrepTrack] = useState('aptitude');
  const [completedTopics, setCompletedTopics] = useState([]);
  const [answeredMap, setAnsweredMap] = useState({});
  const [mockAttempts, setMockAttempts] = useState([]);

  const [companies, setCompanies] = useState(COMPANIES_DATA);
  const [selectedCompanyId, setSelectedCompanyId] = useState(COMPANIES_DATA[0].id);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('prephire_theme', JSON.stringify(theme));
  }, [theme]);

  // Hydrate initial state from Express backend API
  useEffect(() => {
    let active = true;
    async function loadFromBackend() {
      try {
        const [
          jobsRes,
          savedRes,
          appsRes,
          notesRes,
          questionsRes,
          companiesRes,
          mockRes
        ] = await Promise.all([
          api.getJobs(),
          api.getSavedJobs(),
          api.getApplications(),
          api.getPrepNotes(),
          api.getPrepQuestions(),
          api.getCompanies(),
          api.getMockHistory()
        ]);
        if (!active) return;
        setJobs(jobsRes.jobs);
        if (jobsRes.jobs.length > 0) setSelectedJobId(jobsRes.jobs[0].id);
        setSavedJobIds(savedRes.savedJobIds);
        setApplications(appsRes.applications);
        setCompletedTopics(notesRes.completedTopics);
        setAnsweredMap(questionsRes.answeredMap);
        setCompanies(companiesRes.companies);
        setMockAttempts(mockRes.mockAttempts || []);
        setApiConnected(true);
      } catch {
        // Fallback silently to bundled data if backend isn't reachable
        if (active) setApiConnected(false);
      }
    }
    loadFromBackend();
    return () => {
      active = false;
    };
  }, []);

  const handleToggleSave = async (jobId) => {
    setSavedJobIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
    try {
      const res = await api.toggleSaveJob(jobId);
      setSavedJobIds(res.savedJobIds);
    } catch {
      // Keep optimistic state if offline
    }
  };

  const handleApplyJob = async (jobId, form) => {
    const optimistic = {
      jobId,
      ...form,
      status: 'Applied',
      appliedAt: new Date().toLocaleDateString()
    };
    setApplications((prev) =>
      prev.some((a) => a.jobId === jobId) ? prev : [...prev, optimistic]
    );
    try {
      const res = await api.applyJob({ jobId, ...form });
      setApplications(res.applications);
    } catch {
      // Keep optimistic state if offline
    }
  };

  const handleUpdateApplicationStatus = async (jobId, status) => {
    setApplications((prev) =>
      prev.map((a) => (a.jobId === jobId ? { ...a, status } : a))
    );
    try {
      const res = await api.updateApplicationStatus(jobId, status);
      setApplications(res.applications);
    } catch {
      // Keep optimistic state if offline
    }
  };

  const handleWithdrawApplication = async (jobId) => {
    setApplications((prev) => prev.filter((a) => a.jobId !== jobId));
    try {
      const res = await api.withdrawApplication(jobId);
      setApplications(res.applications);
    } catch {
      // Keep optimistic state if offline
    }
  };

  const handlePostJob = async (newJob) => {
    try {
      const res = await api.postJob(newJob);
      setJobs((prev) => [res.job, ...prev]);
      return res.job;
    } catch {
      setJobs((prev) => [newJob, ...prev]);
      return newJob;
    }
  };

  const handleToggleTopicComplete = async (topicId) => {
    setCompletedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
    try {
      const res = await api.toggleNoteComplete(topicId);
      setCompletedTopics(res.completedTopics);
    } catch {
      // Keep optimistic state
    }
  };

  const handleRecordAnswer = async (questionId, record) => {
    setAnsweredMap((prev) => ({
      ...prev,
      [questionId]: record
    }));
    try {
      const res = await api.answerQuestion(questionId, record);
      setAnsweredMap(res.answeredMap);
    } catch {
      // Keep optimistic state
    }
  };

  const handleResetTrackProgress = async (trackId) => {
    const trackQIds = new Set(
      PRACTICE_QUESTIONS.filter((q) => q.category === trackId).map((q) => q.id)
    );
    setAnsweredMap((prev) => {
      const next = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!trackQIds.has(k)) next[k] = v;
      }
      return next;
    });
    try {
      const res = await api.resetTrackProgress(trackId);
      setAnsweredMap(res.answeredMap);
    } catch {
      // Keep optimistic state
    }
  };

  const handleSubmitMockTest = async (payload) => {
    try {
      const res = await api.submitMockTest(payload);
      setMockAttempts(res.mockAttempts);
    } catch {
      // Offline fallback
    }
  };

  const openJob = (jobId) => {
    setSelectedJobId(jobId);
    setActiveTab('jobs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCompany = (companyId) => {
    setSelectedCompanyId(companyId);
    setActiveTab('companies');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPrepTrack = (trackId) => {
    setActivePrepTrack(trackId);
    setActiveTab('prep');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalTopics = Object.values(PREP_NOTES).flat().length;
  const solvedCount = Object.values(answeredMap).filter((a) => a.correct).length;

  return (
    <div>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        apiConnected={apiConnected}
        stats={{
          completedTopics: completedTopics.length,
          totalTopics,
          solvedCount
        }}
      />

      <main className="container main-content">
        {activeTab === 'dashboard' && (
          <DashboardView
            jobs={jobs}
            applications={applications}
            savedJobIds={savedJobIds}
            completedTopics={completedTopics}
            answeredMap={answeredMap}
            companies={companies}
            onNavigate={setActiveTab}
            onOpenJob={openJob}
            onOpenCompany={openCompany}
            onOpenPrepTrack={openPrepTrack}
          />
        )}

        {activeTab === 'jobs' && (
          <JobPortalView
            jobs={jobs}
            selectedJobId={selectedJobId}
            setSelectedJobId={setSelectedJobId}
            savedJobIds={savedJobIds}
            onToggleSave={handleToggleSave}
            applications={applications}
            onApplyJob={handleApplyJob}
            onUpdateApplicationStatus={handleUpdateApplicationStatus}
            onWithdrawApplication={handleWithdrawApplication}
            onPostJob={handlePostJob}
            onOpenCompany={openCompany}
          />
        )}

        {activeTab === 'prep' && (
          <PreparationView
            activeTrack={activePrepTrack}
            setActiveTrack={setActivePrepTrack}
            completedTopics={completedTopics}
            onToggleTopicComplete={handleToggleTopicComplete}
            answeredMap={answeredMap}
            onRecordAnswer={handleRecordAnswer}
            onResetTrackProgress={handleResetTrackProgress}
            mockAttempts={mockAttempts}
            onSubmitMockTest={handleSubmitMockTest}
          />
        )}

        {activeTab === 'companies' && (
          <CompaniesView
            companies={companies}
            selectedCompanyId={selectedCompanyId}
            setSelectedCompanyId={setSelectedCompanyId}
            jobs={jobs}
            onOpenJob={openJob}
            onOpenPrepTrack={openPrepTrack}
          />
        )}
      </main>
    </div>
  );
}

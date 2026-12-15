import express from 'express';
import cors from 'cors';
import { readDb, writeDb, DB_PATH } from './db.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

// Health & summary endpoint
app.get('/api/health', async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json({
      ok: true,
      service: 'prephire-backend',
      dbPath: DB_PATH,
      counts: {
        jobs: db.jobs.length,
        companies: db.companies.length,
        questions: db.practiceQuestions.length,
        applications: db.applications.length
      }
    });
  } catch (err) {
    next(err);
  }
});

// ================= JOBS =================
app.get('/api/jobs', async (req, res, next) => {
  try {
    const db = await readDb();
    const { q = '', experience = 'All', workMode = 'All', jobType = 'All', sort = 'latest' } =
      req.query;
    const query = String(q).trim().toLowerCase();

    let list = db.jobs.filter((job) => {
      if (experience !== 'All' && job.experience !== experience) return false;
      if (workMode !== 'All' && job.workMode !== workMode) return false;
      if (jobType !== 'All' && job.jobType !== jobType) return false;
      if (query) {
        const hay = [job.title, job.company, job.location, ...job.skills]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (sort === 'latest') {
      list = [...list].sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    } else if (sort === 'salary') {
      list = [...list].sort((a, b) => b.salaryNumeric - a.salaryNumeric);
    }

    res.json({ jobs: list });
  } catch (err) {
    next(err);
  }
});

app.post('/api/jobs', async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.title?.trim() || !body.company?.trim()) {
      return res.status(400).json({ error: 'Job title and company are required.' });
    }

    const db = await readDb();
    const newJob = {
      id: `job-${Date.now()}`,
      title: body.title.trim(),
      company: body.company.trim(),
      companyId: body.companyId || null,
      logoText: (body.logoText || body.company.trim().slice(0, 2)).toUpperCase(),
      logoColor: body.logoColor || '#4F46E5',
      location: body.location?.trim() || 'Remote',
      workMode: body.workMode || 'Hybrid',
      jobType: body.jobType || 'Full-Time',
      experience: body.experience || 'Fresher (0-1 yrs)',
      salary: body.salary?.trim() || 'Competitive',
      salaryNumeric: Number(body.salaryNumeric) || 10,
      postedDaysAgo: 0,
      deadline: body.deadline || '2027-02-01',
      skills: Array.isArray(body.skills)
        ? body.skills
        : String(body.skills || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
      eligibility: body.eligibility?.trim() || 'B.E / B.Tech / MCA',
      description:
        body.description?.trim() ||
        'Engineering opportunity posted via PrepHire Portal.',
      responsibilities: Array.isArray(body.responsibilities)
        ? body.responsibilities
        : [
            'Build scalable features and collaborate across product engineering squads.',
            'Write clean, well-tested code and participate in peer code reviews.'
          ],
      requirements: Array.isArray(body.requirements)
        ? body.requirements
        : [
            'Strong problem-solving and programming fundamentals.',
            'Good communication and willingness to learn quickly.'
          ],
      perks: Array.isArray(body.perks) ? body.perks : ['Flexible schedule', 'Learning allowance'],
      featured: Boolean(body.featured)
    };

    db.jobs = [newJob, ...db.jobs];
    await writeDb(db);
    res.status(201).json({ job: newJob });
  } catch (err) {
    next(err);
  }
});

// ================= SAVED JOBS =================
app.get('/api/saved-jobs', async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json({ savedJobIds: db.savedJobIds });
  } catch (err) {
    next(err);
  }
});

app.post('/api/saved-jobs/:jobId/toggle', async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const db = await readDb();
    const exists = db.savedJobIds.includes(jobId);
    db.savedJobIds = exists
      ? db.savedJobIds.filter((id) => id !== jobId)
      : [...db.savedJobIds, jobId];
    await writeDb(db);
    res.json({ savedJobIds: db.savedJobIds, saved: !exists });
  } catch (err) {
    next(err);
  }
});

// ================= APPLICATIONS =================
app.get('/api/applications', async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json({ applications: db.applications });
  } catch (err) {
    next(err);
  }
});

app.post('/api/applications', async (req, res, next) => {
  try {
    const { jobId, fullName, email, college = '', cgpa = '', resumeUrl = '', note = '' } =
      req.body || {};

    if (!jobId || !fullName?.trim() || !email?.trim()) {
      return res.status(400).json({ error: 'jobId, fullName, and email are required.' });
    }

    const db = await readDb();
    const jobExists = db.jobs.some((j) => j.id === jobId);
    if (!jobExists) {
      return res.status(404).json({ error: 'Job not found.' });
    }

    const already = db.applications.find((a) => a.jobId === jobId);
    if (already) {
      return res.status(409).json({ error: 'Already applied to this job.', application: already });
    }

    const application = {
      jobId,
      fullName: fullName.trim(),
      email: email.trim(),
      college: college.trim(),
      cgpa: cgpa.trim(),
      resumeUrl: resumeUrl.trim(),
      note: note.trim(),
      status: 'Applied',
      appliedAt: new Date().toLocaleDateString()
    };

    db.applications = [...db.applications, application];
    await writeDb(db);
    res.status(201).json({ application, applications: db.applications });
  } catch (err) {
    next(err);
  }
});

app.patch('/api/applications/:jobId', async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const { status } = req.body || {};
    const allowed = ['Applied', 'Shortlisted', 'Interview Scheduled', 'Offer Received'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${allowed.join(', ')}` });
    }

    const db = await readDb();
    const idx = db.applications.findIndex((a) => a.jobId === jobId);
    if (idx === -1) {
      return res.status(404).json({ error: 'Application not found.' });
    }
    db.applications[idx] = { ...db.applications[idx], status };
    await writeDb(db);
    res.json({ application: db.applications[idx], applications: db.applications });
  } catch (err) {
    next(err);
  }
});

app.delete('/api/applications/:jobId', async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const db = await readDb();
    db.applications = db.applications.filter((a) => a.jobId !== jobId);
    await writeDb(db);
    res.json({ applications: db.applications });
  } catch (err) {
    next(err);
  }
});

// ================= PREPARATION HUB =================
app.get('/api/prep/notes', async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json({
      tracks: db.prepTracks,
      notes: db.prepNotes,
      completedTopics: db.completedTopics
    });
  } catch (err) {
    next(err);
  }
});

app.post('/api/prep/notes/:topicId/toggle', async (req, res, next) => {
  try {
    const { topicId } = req.params;
    const db = await readDb();
    const exists = db.completedTopics.includes(topicId);
    db.completedTopics = exists
      ? db.completedTopics.filter((id) => id !== topicId)
      : [...db.completedTopics, topicId];
    await writeDb(db);
    res.json({ completedTopics: db.completedTopics });
  } catch (err) {
    next(err);
  }
});

app.get('/api/prep/questions', async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json({
      questions: db.practiceQuestions,
      answeredMap: db.answeredMap
    });
  } catch (err) {
    next(err);
  }
});

app.post('/api/prep/questions/:questionId/answer', async (req, res, next) => {
  try {
    const { questionId } = req.params;
    const { selectedIndex, correct } = req.body || {};
    const db = await readDb();
    const q = db.practiceQuestions.find((item) => item.id === questionId);
    if (!q) {
      return res.status(404).json({ error: 'Question not found.' });
    }

    const record =
      q.type === 'mcq'
        ? {
            selectedIndex: Number(selectedIndex),
            correct: Number(selectedIndex) === q.correctIndex
          }
        : {
            correct: Boolean(correct)
          };

    db.answeredMap = {
      ...db.answeredMap,
      [questionId]: record
    };
    await writeDb(db);
    res.json({ record, answeredMap: db.answeredMap });
  } catch (err) {
    next(err);
  }
});

app.delete('/api/prep/progress/:trackId', async (req, res, next) => {
  try {
    const { trackId } = req.params;
    const db = await readDb();
    const trackQIds = new Set(
      db.practiceQuestions.filter((q) => q.category === trackId).map((q) => q.id)
    );
    const nextMap = {};
    for (const [k, v] of Object.entries(db.answeredMap)) {
      if (!trackQIds.has(k)) nextMap[k] = v;
    }
    db.answeredMap = nextMap;
    await writeDb(db);
    res.json({ answeredMap: db.answeredMap });
  } catch (err) {
    next(err);
  }
});

app.get('/api/prep/mock-history', async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json({ mockAttempts: db.mockAttempts });
  } catch (err) {
    next(err);
  }
});

app.post('/api/prep/mock-submit', async (req, res, next) => {
  try {
    const { scope = 'all', questionIds = [], answers = {} } = req.body || {};
    const db = await readDb();
    const questions = db.practiceQuestions.filter((q) => questionIds.includes(q.id));
    const score = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const total = questions.length;
    const percentage = total ? Math.round((score / total) * 100) : 0;

    const attempt = {
      id: `mock-${Date.now()}`,
      scope,
      score,
      total,
      percentage,
      submittedAt: new Date().toISOString()
    };

    db.mockAttempts = [attempt, ...db.mockAttempts].slice(0, 20);
    await writeDb(db);
    res.status(201).json({ attempt, mockAttempts: db.mockAttempts });
  } catch (err) {
    next(err);
  }
});

// ================= COMPANIES =================
app.get('/api/companies', async (req, res, next) => {
  try {
    const db = await readDb();
    const { q = '', category = 'All' } = req.query;
    const query = String(q).trim().toLowerCase();

    const list = db.companies.filter((c) => {
      if (category !== 'All' && c.category !== category) return false;
      if (query) {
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
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    res.json({ companies: list });
  } catch (err) {
    next(err);
  }
});

app.get('/api/companies/:id', async (req, res, next) => {
  try {
    const db = await readDb();
    const company = db.companies.find((c) => c.id === req.params.id);
    if (!company) return res.status(404).json({ error: 'Company not found.' });
    res.json({ company });
  } catch (err) {
    next(err);
  }
});

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('[PrepHire API Error]', err);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, '127.0.0.1', async () => {
  await readDb();
  console.log(`PrepHire backend API running at http://127.0.0.1:${PORT}`);
});

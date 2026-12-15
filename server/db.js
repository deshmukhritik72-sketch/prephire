import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INITIAL_JOBS } from '../src/data/jobsData.js';
import { COMPANIES_DATA } from '../src/data/companiesData.js';
import { PREP_TRACKS, PREP_NOTES } from '../src/data/prepNotesData.js';
import { PRACTICE_QUESTIONS } from '../src/data/prepQuestionsData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
export const DB_PATH = path.join(DATA_DIR, 'db.json');

function buildInitialDb() {
  return {
    jobs: INITIAL_JOBS,
    companies: COMPANIES_DATA,
    prepTracks: PREP_TRACKS,
    prepNotes: PREP_NOTES,
    practiceQuestions: PRACTICE_QUESTIONS,
    applications: [],
    savedJobIds: [],
    completedTopics: [],
    answeredMap: {},
    mockAttempts: []
  };
}

let writeQueue = Promise.resolve();

export async function readDb() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') {
      const seed = buildInitialDb();
      await writeDb(seed);
      return seed;
    }
    throw err;
  }
}

export function writeDb(data) {
  writeQueue = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpPath = `${DB_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), 'utf8');
    await fs.rename(tmpPath, DB_PATH);
  });
  return writeQueue;
}

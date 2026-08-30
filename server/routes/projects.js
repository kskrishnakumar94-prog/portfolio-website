import { Router } from 'express';

const router = Router();

// ---- Configuration ----
const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'kskrishnakumar94-prog';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || null; // optional, raises rate limit 60/hr -> 5000/hr

// Repos that exist on GitHub but shouldn't show up as a "project" card
// (the portfolio site itself, throwaway/empty repos, etc). Edit this list any time.
const EXCLUDED_REPOS = (process.env.EXCLUDED_REPOS || 'portfolio-website')
  .split(',')
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
let cache = { data: null, fetchedAt: 0 };

async function fetchReposFromGitHub() {
  const now = Date.now();
  if (cache.data && now - cache.fetchedAt < CACHE_TTL_MS) {
    return cache.data;
  }

  const headers = { Accept: 'application/vnd.github+json' };
  if (GITHUB_TOKEN) headers.Authorization = `Bearer ${GITHUB_TOKEN}`;

  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
    { headers }
  );

  if (!res.ok) {
    if (cache.data) return cache.data;
    throw new Error(`GitHub API error: ${res.status}`);
  }

  const repos = await res.json();

  const projects = repos
    .filter((repo) => !repo.fork)
    .filter((repo) => !EXCLUDED_REPOS.includes(repo.name.toLowerCase()))
    .filter((repo) => repo.size > 0)
    .map((repo) => ({
      id: repo.id,
      slug: repo.name,
      title: repo.name
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      year: String(new Date(repo.updated_at).getFullYear()),
      stack: repo.language ? [repo.language] : [],
      summary: repo.description || 'No description provided yet.',
      link: repo.html_url,
      demo: repo.homepage || null,
      updatedAt: repo.updated_at,
    }))
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  cache = { data: projects, fetchedAt: now };
  return projects;
}

router.get('/', async (req, res) => {
  try {
    const projects = await fetchReposFromGitHub();
    res.json({ success: true, data: projects });
  } catch (err) {
    console.error('Failed to load GitHub repos:', err.message);
    res.status(502).json({ success: false, message: 'Could not load projects from GitHub right now.' });
  }
});

router.get('/:slug', async (req, res) => {
  try {
    const projects = await fetchReposFromGitHub();
    const project = projects.find((p) => p.slug.toLowerCase() === req.params.slug.toLowerCase());
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, data: project });
  } catch (err) {
    console.error('Failed to load GitHub repos:', err.message);
    res.status(502).json({ success: false, message: 'Could not load projects from GitHub right now.' });
  }
});

export default router;

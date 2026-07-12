const API_URL = import.meta.env.VITE_API_URL || '/api';

export async function fetchProjects() {
  const res = await fetch(`${API_URL}/projects`);
  if (!res.ok) throw new Error('Failed to fetch projects');
  return res.json();
}

export async function fetchProject(slug) {
  const res = await fetch(`${API_URL}/projects/${slug}`);
  if (!res.ok) throw new Error('Project not found');
  return res.json();
}

export async function sendContactMessage(payload) {
  const res = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to send message');
  }
  return data;
}

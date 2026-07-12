import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProject } from '../api.js';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setStatus('loading');
    fetchProject(slug)
      .then((res) => {
        setProject(res.data);
        setStatus('done');
      })
      .catch(() => setStatus('error'));
  }, [slug]);

  return (
    <section className="container" style={{ paddingTop: 64 }}>
      <Link to="/" className="eyebrow" style={{ marginBottom: 24, display: 'inline-flex' }}>
        back to home
      </Link>

      {status === 'loading' && <p>Loading…</p>}
      {status === 'error' && <p>Project not found.</p>}

      {project && (
        <div style={{ maxWidth: 640 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', marginBottom: 12 }}>
            {project.title}
          </h1>
          <p style={{ color: 'var(--slate)', marginBottom: 20 }}>{project.summary}</p>
          <ul style={{ display: 'flex', gap: 8, flexWrap: 'wrap', listStyle: 'none', marginBottom: 24 }}>
            {project.stack.map((tech) => (
              <li
                key={tech}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--signal)',
                  background: 'rgba(91,127,255,0.1)',
                  padding: '4px 10px',
                  borderRadius: 4,
                }}
              >
                {tech}
              </li>
            ))}
          </ul>
          <a href={project.link} target="_blank" rel="noreferrer" className="btn btn--primary">
            View repository
          </a>
        </div>
      )}
    </section>
  );
}

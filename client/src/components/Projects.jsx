import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProjects } from '../api.js';
import './Projects.css';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    fetchProjects()
      .then((res) => {
        setProjects(res.data);
        setStatus('done');
      })
      .catch(() => setStatus('error'));
  }, []);

  return (
    <section id="work">
      <div className="container">
        <p className="eyebrow">selected work</p>
        <h2 className="section-title">Projects</h2>

        {status === 'loading' && <p className="projects__status">Loading projects…</p>}
        {status === 'error' && (
          <p className="projects__status">Couldn't load projects. Is the API running?</p>
        )}

        <div className="projects__grid">
          {projects.map((p) => (
            <Link to={`/projects/${p.slug}`} key={p.id} className="project-card">
              <div className="project-card__tab">
                <span className="project-card__filename">{p.slug}.ts</span>
                <span className="project-card__year">{p.year}</span>
              </div>
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__summary">{p.summary}</p>
              <ul className="project-card__stack">
                {p.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

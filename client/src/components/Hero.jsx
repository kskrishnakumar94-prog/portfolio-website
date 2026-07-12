import { useEffect, useState } from 'react';
import './Hero.css';

const LINES = [
  { prompt: '$', text: 'whoami' },
  { prompt: '>', text: 'Krishnakumar K S — B.Tech CSE student' },
  { prompt: '$', text: 'cat focus.txt' },
  { prompt: '>', text: 'full-stack development, problem solving, always learning' },
];

export default function Hero() {
  const [displayed, setDisplayed] = useState([]);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= LINES.length) return;
    const current = LINES[lineIndex];

    if (charIndex <= current.text.length) {
      const timeout = setTimeout(() => {
        setDisplayed((prev) => {
          const copy = [...prev];
          copy[lineIndex] = { ...current, text: current.text.slice(0, charIndex) };
          return copy;
        });
        setCharIndex((c) => c + 1);
      }, current.prompt === '$' ? 45 : 18);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }, 220);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, lineIndex]);

  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">open to internships & entry-level roles</p>
          <h1 className="hero__title">
            I'm still learning, and <span className="hero__title-accent">that's the point</span>.
          </h1>
          <p className="hero__sub">
            B.Tech CSE student building full-stack projects, one bug at a time. I like figuring
            out how things work under the hood and turning that into software people can
            actually use.
          </p>
          <div className="hero__cta">
            <a href="/#work" className="btn btn--primary">
              See the work
            </a>
            <a href="/#contact" className="btn btn--ghost">
              Get in touch
            </a>
          </div>
        </div>

        <div className="terminal" role="img" aria-label="Terminal showing introduction">
          <div className="terminal__bar">
            <span className="terminal__dot" style={{ background: '#ff5f56' }} />
            <span className="terminal__dot" style={{ background: '#ffbd2e' }} />
            <span className="terminal__dot" style={{ background: '#27c93f' }} />
            <span className="terminal__title">alex@portfolio</span>
          </div>
          <div className="terminal__body">
            {displayed.map((line, i) => (
              <div className="terminal__line" key={i}>
                <span className={`terminal__prompt ${line.prompt === '>' ? 'is-output' : ''}`}>
                  {line.prompt}
                </span>
                <span>{line.text}</span>
              </div>
            ))}
            <span className="terminal__cursor" />
          </div>
        </div>
      </div>
    </section>
  );
}

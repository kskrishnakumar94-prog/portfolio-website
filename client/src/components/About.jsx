import './About.css';

const SKILLS = [
  'JavaScript',
  'HTML / CSS',
  'SQL',
  'React & Node.js',
  'Data structures & algorithms',
  'Git & GitHub',
];

export default function About() {
  return (
    <section id="about">
      <div className="container about__grid">
        <div>
          <p className="eyebrow">about</p>
          <h2 className="section-title">A little context</h2>
          <p className="about__text">
            I'm a B.Tech Computer Science student who enjoys building things end to end — from
            designing how data should flow, to writing the backend logic, to making sure the
            interface actually makes sense to someone using it for the first time.
          </p>
          <p className="about__text">
            My first real full-stack project, a restaurant management system, taught me more
            about debugging and database design than any lecture could. I'm currently focused on
            getting stronger with JavaScript, SQL, and the fundamentals of system design, and
            looking for opportunities to learn from real-world codebases.
          </p>
        </div>
        <div className="about__skills">
          <p className="about__skills-label">Stack</p>
          <ul>
            {SKILLS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

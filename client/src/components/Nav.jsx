import { Link } from 'react-router-dom';
import './Nav.css';

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link to="/" className="nav__logo">
          krishna<span className="nav__logo-dot">.</span>ks
        </Link>
        <nav className="nav__links">
          <a href="/#work">work</a>
          <a href="/#about">about</a>
          <a href="/#contact">contact</a>
        </nav>
      </div>
    </header>
  );
}

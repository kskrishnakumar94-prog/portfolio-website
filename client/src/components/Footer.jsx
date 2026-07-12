import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} Krishnakumar K S</span>
        <div className="footer__links">
          <a href="https://github.com/kskrishnakumar94-prog" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="mailto:kskrishnakumar94@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
}

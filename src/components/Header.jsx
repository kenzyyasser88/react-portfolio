
import { Link } from 'react-router-dom';

function Header({ isDark, onToggleTheme }) {
  return (
    <header className="header">
      <Link to="/" className="logo">
        Kenzy yasser<span>.</span>
      </Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/projects">Projects</Link>

        <a href="/#skills">Skills</a>

        <a href="/#certificates">Certificates</a>

        <a href="/#contact">Contact</a>
      </nav>

      <div className="header-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
        >
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </header>
  );
}

export default Header;

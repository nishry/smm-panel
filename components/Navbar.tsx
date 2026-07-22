export default function Navbar() {
  return (
    <header className="navbar-wrapper">
      <div className="navbar">

        <div className="logo">
          SMM PANEL
        </div>

        <nav className="nav-links">
          <a className="active">Home</a>
          <a>Services</a>
          <a>About</a>
          <a>API</a>
          <a>Contact</a>
        </nav>

        <div className="nav-buttons">
          

          <button className="signup">
            Sign In
          </button>
        </div>

      </div>
    </header>
  );
}

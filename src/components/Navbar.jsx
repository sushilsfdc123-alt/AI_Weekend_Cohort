import "../styles/navbar.css";

function Navbar({ onReserveClick }) {
  return (
    <nav className="navbar">

      <div className="logo">
        AI <span>Confidence</span>
      </div>

      <div className="nav-links">

        <a href="#journey">
          Curriculum
        </a>

        <a href="#faq">
          FAQ
        </a>

        <button onClick={onReserveClick}>
          Cohort 2
        </button>

      </div>

    </nav>
  );
}

export default Navbar;

import "../styles/hero.css";
function Hero({ onReserveClick }) {
  return (
    <section className="hero">
      <div className="container">

        <p className="badge">
          🚀 Cohort 2 • Weekend Live Program
        </p>

        <h1>
          Understand AI.
          <br />
          With Confidence.
        </h1>

        <p className="subtitle">
          Built for busy professionals who are tired of pretending to understand AI.
          Learn the concepts behind ChatGPT, RAG, Agents and Modern AI —
          in just 8 weekends.
        </p>

        <div className="buttons">
          <button className="primary"
          onClick={onReserveClick}
          >

            Reserve My Seat
          </button>
        </div>

        <p className="trust">
          ✔ Cohort 1 Completed Successfully • ✔ Weekend Only • ✔ Live Sessions • ✔ Limited Seats
        </p>

      </div>
    </section>
  );
}

export default Hero;

import "../styles/cta.css";

function CTA() {
  return (
    <section className="cta">

      <div className="cta-box">

        <span className="tag">
          🚀 Cohort 2 • Weekend Live Program
        </span>

        <h2>
          Reserve Your Seat
        </h2>

        <p>

          🎉 Cohort 1 successfully completed.

          <br /><br />

          🚀 Applications are now open for Cohort 2.

          <br /><br />

          Only <strong>20 working professionals</strong> will be part of this live cohort.

        </p>

        <form className="waitlist-form">

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="text"
            placeholder="WhatsApp Number"
          />

          <button>
            Reserve My Seat
          </button>

        </form>

        <div className="social-proof">

          ⭐⭐⭐⭐⭐

          <br /><br />

          Professionals from consulting, product management,
          engineering and business teams joined Cohort 1.

        </div>

      </div>

    </section>
  );
}

export default CTA;
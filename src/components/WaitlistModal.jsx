import { useState } from "react";
import "../styles/waitlist.css";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbw_gcU-gBbBz1AZ02I-Zava33DBx8kRZmkkqdNC2H760_Pn3mewMRGbQ6u3GBqYatUk/exec";

function WaitlistModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    if (!form.name || !form.email || !form.phone) {
      alert("Please fill all the fields.");
      return;
    }

    setLoading(true);

    try {

      await fetch(SCRIPT_URL, {

        method: "POST",

        body: JSON.stringify({

          name: form.name,
          email: form.email,
          phone: form.phone,
          source: "Landing Page"

        })

      });

      setSubmitted(true);

    } catch (error) {

      alert("Something went wrong. Please try again.");

    }

    setLoading(false);

  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <button
          className="close-btn"
          onClick={() => {

            setSubmitted(false);

            setForm({
              name: "",
              email: "",
              phone: ""
            });

            onClose();

          }}
        >
          ×
        </button>

        {!submitted ? (

          <>

            <h2>Reserve Your Seat</h2>

            <p>

              Join Cohort 2 and become one of the first professionals
              to learn AI with confidence.

            </p>

            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />

            <button
              className="submit-btn"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Reserve My Seat"}
            </button>

          </>

        ) : (

          <div className="success">

            <h2>🎉 Great!</h2>

            <p>

              You've taken the first step towards becoming
              <strong> AI Confident.</strong>

            </p>

            <p>

              Thank you for registering.

              <br /><br />

              I'll personally reach out to you soon with Cohort 2 details.

            </p>

            <button
              className="submit-btn"
              onClick={() => {

                setSubmitted(false);

                setForm({
                  name: "",
                  email: "",
                  phone: ""
                });

                onClose();

              }}
            >
              Awesome!
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default WaitlistModal;
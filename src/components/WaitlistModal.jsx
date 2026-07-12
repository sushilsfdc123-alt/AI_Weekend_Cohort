import { useState } from "react";
import "../styles/waitlist.css";

function WaitlistModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">

      <div className="modal">

        <button
          className="close-btn"
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
        >
          ×
        </button>

        {!submitted ? (
          <>
            <h2>Reserve Your Seat</h2>

            <p>
              Join Cohort 2 and become one of the first professionals to learn
              AI with confidence.
            </p>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <button
              className="submit-btn"
              onClick={() => setSubmitted(true)}
            >
              Reserve My Seat
            </button>
          </>
        ) : (
          <div className="success">

            <h2>🎉 Congratulations!</h2>

            <p>
              Great, you've taken the first step toward becoming
              <strong> AI Confident.</strong>
            </p>

            <p>
              I'll personally reach out to you with Cohort 2 details soon.
            </p>

            <button
              className="submit-btn"
              onClick={() => {
                setSubmitted(false);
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
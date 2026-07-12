import "../styles/whatsapp.css";
import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {
  const phone = "917207771001";

  const message =
    "Hi Sushil 👋\n\nI came across AI Confidence and I'm interested in Cohort 2.\n\nI'd like to know more before reserving my seat.";

  return (
    <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
    >
      <FaWhatsapp className="whatsapp-icon" />

      <span className="whatsapp-text">
        Connect over WhatsApp
      </span>
    </a>
  );
}

export default WhatsAppButton;
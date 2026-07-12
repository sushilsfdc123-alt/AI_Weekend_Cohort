import "../styles/whyconfidence.css";

function WhyConfidence() {
  const reasons = [
    {
      title: "🧠 Learn the Concepts",
      text: "Understand how AI actually works instead of memorizing prompts."
    },
    {
      title: "🎯 Learn with Clarity",
      text: "No jargon. Every topic is explained using simple language and practical examples."
    },
    {
      title: "🚀 Build Confidence",
      text: "Walk into your next AI meeting knowing exactly what people are talking about."
    }
  ];

  return (
    <section className="why-section">

      <h2>Why AI Confidence?</h2>

      <p className="why-subtitle">
        Most AI courses teach tools.
        <br />
        We help you build understanding.
      </p>

      <div className="why-grid">

        {reasons.map((item, index) => (
          <div className="why-card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default WhyConfidence;
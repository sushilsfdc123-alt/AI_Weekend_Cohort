import "../styles/painpoints.css";

function PainPoints() {
  const points = [
    {
      emoji: "😕",
      title: "Lost in AI meetings?",
      text: "Everyone talks about RAG, MCP, Agents and Embeddings... but you're still trying to connect the dots."
    },
    {
      emoji: "🤖",
      title: "Using AI jargon without understanding it?",
      text: "You've heard the terms. You've watched a few videos. But the concepts still don't fit together."
    },
    {
      emoji: "⏰",
      title: "Too busy to learn?",
      text: "Between work, family and life, you don't have time for 100-hour YouTube playlists."
    },
    {
      emoji: "🚀",
      title: "You know AI matters.",
      text: "You simply need a structured path that explains AI in plain English with practical examples."
    }
  ];

  return (
    <section className="pain-section">

      <h2>Ever felt like this?</h2>

      <p className="pain-subtitle">
        If you nodded even once, this cohort was designed for you.
      </p>

      <div className="pain-grid">

        {points.map((item, index) => (

          <div className="pain-card" key={index}>

            <div className="emoji">
              {item.emoji}
            </div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default PainPoints;
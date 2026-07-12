import "../styles/journey.css";

function Journey() {

  const weeks = [
    {
      week: "Week 1",
      title: "AI Foundations",
      description:
        "Understand how modern AI works, key terminology, LLMs, tokens, context windows and why ChatGPT actually works."
    },

    {
      week: "Week 2",
      title: "Prompt Engineering",
      description:
        "Master prompting techniques, reasoning patterns and frameworks that consistently produce better AI responses."
    },

    {
      week: "Week 3",
      title: "RAG & Enterprise Knowledge Systems",
      description:
        "Learn how enterprises connect AI with internal documents using embeddings, vector databases and Retrieval Augmented Generation."
    },

    {
      week: "Week 4",
      title: "MCP & AI Connectors",
      description:
        "Understand the latest Model Context Protocol (MCP), APIs and how AI securely connects with enterprise applications."
    },

    {
      week: "Week 5",
      title: "AI Agents",
      description:
        "Build autonomous AI agents that can reason, plan, call tools and automate multi-step business workflows."
    },

    {
      week: "Week 6",
      title: "Evaluation & Guardrails",
      description:
        "Learn how production AI systems are evaluated, monitored and protected against hallucinations and unsafe responses."
    },

    {
      week: "Week 7",
      title: "Build Your Own AI Application",
      description:
        "Apply everything you've learned to build an end-to-end AI application that solves a real business problem."
    },

    {
      week: "Week 8",
      title: "Demo Day & Roadmap",
      description:
        "Present your project, receive feedback, understand real industry use cases and build confidence for your AI journey ahead."
    }
  ];

  return (
    <section id="journey" className="journey">

      <div className="journey-header">

        <h2>Your 8-Week AI Journey</h2>

        <p className="journey-subtitle">
          Every weekend builds on the previous one.
          <br />
          By the end of the cohort you'll confidently understand, discuss and build modern AI applications.
        </p>

      </div>

      <div className="timeline">

        {weeks.map((item, index) => (

          <div className="week-card" key={index}>

            <span className="week-number">
              {item.week}
            </span>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Journey;
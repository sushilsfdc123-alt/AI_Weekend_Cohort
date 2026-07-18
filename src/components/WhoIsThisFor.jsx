import "../styles/whoisthisfor.css";

const audience = [
  {
    icon: "👨‍💼",
    title: "Product Managers",
    description:
      "Learn the fundamentals of modern GenAI to make informed product decisions, identify AI opportunities, and collaborate confidently with engineering teams."
  },
  {
    icon: "📊",
    title: "Business Analysts",
    description:
      "Understand GenAI concepts well enough to translate business problems into AI use cases, write better requirements, and contribute effectively to AI initiatives."
  },
  {
    icon: "🧪",
    title: "Curious Mind",
    description:
      "Experienced Professional curious to learn and apply GenAI in day to day work."
  },
  {
    icon: "🤝",
    title: "Consultants & Delivery Leaders",
    description:
      "Lead AI conversations with clients and stakeholders, evaluate AI opportunities, and confidently drive enterprise AI transformation programs."
  }
];

function WhoIsThisFor() {
  return (
    <section className="audience-section" id="audience">
      <div className="container">

        <h2>Designed for Mid-Career Professionals Ready to Thrive in the GenAI Era</h2>

        <p className="audience-subtitle">
          If you've spent the last few years building your career and now find
          AI becoming part of every business conversation, this program is
          designed to help you understand AI with confidence—without needing to
          become a machine learning engineer.
        </p>

        <div className="audience-grid">
          {audience.map((item) => (
            <div className="audience-card" key={item.title}>
              <div className="audience-icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="audience-footer">
          <strong>
            Designed for professionals having industry experience
          </strong>
          <p>
            Build the confidence to understand and apply GenAI in your role and not to
            become an AI researcher.
          </p>
        </div>

      </div>
    </section>
  );
}

export default WhoIsThisFor;
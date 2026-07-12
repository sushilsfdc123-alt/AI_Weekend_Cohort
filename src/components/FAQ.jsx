import "../styles/faq.css";
import { useState } from "react";

function FAQ() {
  const faqs = [
    {
      question: "Do I need coding experience?",
      answer:
        "No. This cohort is designed for beginners as well as working professionals. We focus on understanding AI concepts first and then gradually move towards building practical AI applications."
    },
    {
      question: "I'm from Product, HR, Finance or Sales. Can I join?",
      answer:
        "Absolutely. AI is transforming every business function. The cohort is designed for professionals from both technical and non-technical backgrounds."
    },
    {
      question: "What if I miss a live session?",
      answer:
        "Every session will be recorded so you can catch up later. You'll also receive learning material and assignments."
    },
    {
      question: "How much time should I dedicate every week?",
      answer:
        "Around 4–6 hours per week including the live weekend session, practice and assignments."
    },
    {
      question: "Will we build something during the cohort?",
      answer:
        "Yes. During the final weeks you'll build a practical AI application that brings together everything you've learned."
    },
    {
      question: "Is this suitable for complete beginners?",
      answer:
        "Yes. We assume no prior AI knowledge. The goal is to help you build confidence from the ground up."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq" id="faq">
      <h2>Frequently Asked Questions</h2>

      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>
            <button
              className="faq-question"
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            >
              {faq.question}
            </button>

            {openIndex === index && (
              <p className="faq-answer">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
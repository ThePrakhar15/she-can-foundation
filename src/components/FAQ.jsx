import { useState } from "react";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is She Can Foundation?",
      answer:
        "She Can Foundation empowers women through education, mentorship, and skill development.",
    },

    {
      question: "How can I volunteer?",
      answer:
        "You can join our programs through the contact page and become part of our mission.",
    },

    {
      question: "Do you provide training programs?",
      answer:
        "Yes, we organize workshops and leadership programs for women and communities.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>

      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div className="faq-card" key={index}>
            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <h3>{faq.question}</h3>

              <span>
                {openIndex === index ? "-" : "+"}
              </span>
            </div>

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
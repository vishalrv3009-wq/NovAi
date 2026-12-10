import { useState } from "react";
import { ChevronDown } from "lucide-react";

function FAQ() {
  const faqs = [
    {
      question: "Is there a free trial?",
      answer: "Yes! We offer a 14-day free trial with full access."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Absolutely. There are no long-term contracts."
    },
    {
      question: "Is my data secure?",
      answer: "Yes. We use industry-standard security practices."
    },
    {
      question: "Do you offer team plans?",
      answer: "Yes! Our Enterprise plan supports teams of all sizes."
    }
  ];

  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Frequently Asked Questions
        </h2>

        <p className="text-gray-400 text-center mt-4">
          Everything you need to know about NovAI.
        </p>

        <div className="mt-16 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-white/10 rounded-2xl p-6"
            >
              <button
                className="w-full flex justify-between items-center text-left"
                onClick={() =>
                  setOpen(open === index ? null : index)
                }
              >
                <span className="font-semibold text-lg">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition-transform ${
                    open === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open === index && (
                <p className="text-gray-400 mt-4">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;
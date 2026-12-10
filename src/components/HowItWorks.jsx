import { PenSquare, Cpu, Rocket } from "lucide-react";

function HowItWorks() {
  const steps = [
    {
      icon: <PenSquare size={40} />,
      title: "Describe Your Task",
      desc: "Tell NovAI what you need, from blogs to business analytics."
    },
    {
      icon: <Cpu size={40} />,
      title: "AI Processes",
      desc: "Our AI analyzes your request and generates the perfect solution."
    },
    {
      icon: <Rocket size={40} />,
      title: "Get Results",
      desc: "Receive high-quality content, insights, and automation instantly."
    }
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          How It Works
        </h2>

        <p className="text-gray-400 text-center mt-4">
          Three simple steps to supercharge your productivity.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-gray-900 p-8 rounded-3xl border border-white/10 hover:border-violet-500 transition duration-300 hover:-translate-y-3 text-center"
            >
              <div className="text-violet-500 flex justify-center">
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {step.title}
              </h3>

              <p className="text-gray-400 mt-4">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
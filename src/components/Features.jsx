import {
    Sparkles,
    Image,
    BarChart3,
    Zap,
  } from "lucide-react";
  import { motion } from "framer-motion";
  
  function Features() {
    const features = [
      {
        icon: <Sparkles size={40} />,
        title: "AI Content",
        desc: "Generate blogs, emails and captions instantly."
      },
      {
        icon: <Image size={40} />,
        title: "AI Images",
        desc: "Create stunning visuals from prompts."
      },
      {
        icon: <BarChart3 size={40} />,
        title: "Analytics",
        desc: "Get business insights in seconds."
      },
      {
        icon: <Zap size={40} />,
        title: "Automation",
        desc: "Automate repetitive tasks effortlessly."
      }
    ];
  
    return (
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
  
          <h2 className="text-5xl font-bold text-center">
            Powerful Features
          </h2>
  
          <p className="text-gray-400 text-center mt-4">
            Everything you need to grow your business.
          </p>
  
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
  
            {features.map((feature, index) => (
              <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              className="bg-gray-900 p-8 rounded-3xl border border-white/10 hover:border-violet-500 transition duration-300 hover:-translate-y-3"
            >
                <div className="text-violet-500">
                  {feature.icon}
                </div>
  
                <h3 className="text-2xl font-semibold mt-6">
                  {feature.title}
                </h3>
  
                <p className="text-gray-400 mt-4">
                  {feature.desc}
                </p>
                </motion.div>
            ))}
  
          </div>
        </div>
      </section>
    );
  }
  
  export default Features;
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="min-h-screen flex items-center">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            AI That Works
            <span className="block text-violet-500">
              While You Sleep
            </span>
          </h1>

          <p className="text-gray-400 text-lg mt-6">
            Automate content creation,
            marketing, and business workflows
            with one powerful AI platform.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-lg">
              Start Free Trial
            </button>

            <button className="border border-white/20 px-6 py-3 rounded-lg">
              Watch Demo
            </button>
          </div>

          <div className="flex gap-8 mt-10">
            <div>
              <h2 className="text-3xl font-bold">12K+</h2>
              <p className="text-gray-400">Users</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">95%</h2>
              <p className="text-gray-400">Time Saved</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">4.9★</h2>
              <p className="text-gray-400">Rating</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="bg-gray-900 border border-white/10 rounded-3xl p-6 shadow-2xl">

            <h3 className="text-xl font-semibold mb-6">
              AI Dashboard
            </h3>

            <div className="grid grid-cols-2 gap-4">

              <div className="bg-black/30 p-4 rounded-xl">
                <p className="text-gray-400">
                  Content Generated
                </p>
                <h2 className="text-3xl font-bold">
                  1,250
                </h2>
              </div>

              <div className="bg-black/30 p-4 rounded-xl">
                <p className="text-gray-400">
                  Hours Saved
                </p>
                <h2 className="text-3xl font-bold">
                  320
                </h2>
              </div>

              <div className="bg-black/30 p-4 rounded-xl">
                <p className="text-gray-400">
                  Projects
                </p>
                <h2 className="text-3xl font-bold">
                  52
                </h2>
              </div>

              <div className="bg-black/30 p-4 rounded-xl">
                <p className="text-gray-400">
                  AI Credits
                </p>
                <h2 className="text-3xl font-bold">
                  8500
                </h2>
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;
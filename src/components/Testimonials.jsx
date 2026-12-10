function Testimonials() {
    const testimonials = [
      {
        name: "Sarah Johnson",
        role: "Marketing Manager",
        review:
          "NovAI reduced our content creation time by 80%. It's a game changer!"
      },
      {
        name: "David Chen",
        role: "Startup Founder",
        review:
          "The AI automation features helped our team save countless hours every week."
      },
      {
        name: "Emily Carter",
        role: "Content Creator",
        review:
          "The image generation and content tools are simply amazing."
      }
    ];
  
    return (
      <section
        id="testimonials"
        className="py-24 px-6 bg-gray-950"
      >
        <div className="max-w-7xl mx-auto">
  
          <h2 className="text-5xl font-bold text-center">
            Loved by Thousands
          </h2>
  
          <p className="text-gray-400 text-center mt-4">
            See what our customers have to say.
          </p>
  
          <div className="grid md:grid-cols-3 gap-8 mt-16">
  
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="bg-gray-900 p-8 rounded-3xl border border-white/10 hover:border-violet-500 transition duration-300 hover:-translate-y-3"
              >
                <div className="text-yellow-400 text-2xl">
                  ★★★★★
                </div>
  
                <p className="text-gray-300 mt-6">
                  "{item.review}"
                </p>
  
                <div className="mt-8">
                  <h3 className="font-bold text-lg">
                    {item.name}
                  </h3>
  
                  <p className="text-gray-400">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
  
          </div>
        </div>
      </section>
    );
  }
  
  export default Testimonials;
import { Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Nov<span className="text-violet-500">AI</span>
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>

        <button className="hidden md:block bg-violet-600 hover:bg-violet-700 px-5 py-2 rounded-lg">
          Start Free Trial
        </button>

        <Menu className="md:hidden" />
      </div>
    </nav>
  );
}

export default Navbar;
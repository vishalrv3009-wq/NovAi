import {
    FaGithub,
    FaInstagram,
    FaLinkedin,
    FaTwitter,
  } from "react-icons/fa";
  
  
  function Footer() {
    return (
      <footer className="bg-black py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
  
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
  
            <div>
              <h2 className="text-3xl font-bold">
                Nov<span className="text-violet-500">AI</span>
              </h2>
  
              <p className="text-gray-400 mt-2">
                AI That Works While You Sleep.
              </p>
            </div>
  
            <div className="flex gap-6">
            <FaGithub />
  <FaInstagram />
  <FaLinkedin />
  <FaTwitter />
            </div>
  
          </div>
  
          <p className="text-center text-gray-500 mt-10">
            © 2026 NovaAI. All rights reserved.
          </p>
  
        </div>
      </footer>
    );
  }
  
  export default Footer;
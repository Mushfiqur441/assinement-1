const Footer = () => {
  return (
    <footer className="border-t border-gray-100 shadow-xs bg-white mt-12">
      <div className="max-w-7xl mx-auto px-8 md:px-14 lg:px-20 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Dev <span className="text-pink-600">Stack</span>
            </h2>
            <p className="text-sm text-gray-500 my-3">
              Curated tools, technologies, and resources for developers building
              modern software.
            </p>
            <div className="flex gap-3 text-sm text-gray-600">
              <a href="#github">GitHub</a>
              <a href="#twitter">Twitter</a>
              <a href="#linkedin">LinkedIn</a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-gray-800 mb-3">PRODUCT</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#home">Home</a></li>
              <li><a href="#technologies">Technologies</a></li>
              <li><a href="#projects">Projects</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-gray-800 mb-3">COMPANY</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#careers">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-gray-800 mb-3">LEGAL</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-8 pt-4 flex justify-between text-xs text-gray-400">
          <p>© 2026 Dev Stack. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

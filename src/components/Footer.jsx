export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-xl font-bold text-purple-400 mb-4">Maira Aslam</h4>
            <p className="text-gray-400">AI/ML Engineer & Full-Stack Developer</p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#education" className="hover:text-purple-400 transition">Education</a></li>
              <li><a href="#experience" className="hover:text-purple-400 transition">Experience</a></li>
              <li><a href="#projects" className="hover:text-purple-400 transition">Projects</a></li>
              <li><a href="#skills" className="hover:text-purple-400 transition">Skills</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Connect</h4>
            <div className="space-y-2 text-gray-400">
              <p className="email">
                <span className="font-semibold text-white">Email: </span>
                <a href="mailto:mairaslam2014@gmail.com" className="hover:text-purple-400 transition">
                  mairaslam2014@gmail.com
                </a>
              </p>
              <p className="phone">
                <span className="font-semibold text-white">Phone: </span>
                <a href="tel:+917683067259" className="hover:text-purple-400 transition">
                  +91 768-306-7259
                </a>
              </p>
              <div className="flex gap-4 mt-4">
                <a 
                  href="https://www.linkedin.com/in/maira-aslam-02135a255/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-purple-400 transition"
                >
                  LinkedIn
                </a>
                <a 
                  href="https://github.com/mairaaslam1" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-purple-400 transition"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Maira Aslam. All rights reserved.</p>
          <p className="mt-2 text-sm">Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}

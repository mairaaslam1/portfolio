export default function Hero() {
  return (
    <section id="hero" className="pt-32 pb-20 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Maira Aslam
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8">
            AI/ML Engineer | Full-Stack Developer
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Passionate about building intelligent solutions and innovative technologies. 
            Specialized in AI, Machine Learning, and Full-Stack Development.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a href="tel:+917683067259" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
              +91 768-306-7259
            </a>
            <a href="mailto:mairaslam2014@gmail.com" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Email
            </a>
            <a href="https://www.linkedin.com/in/maira-aslam-02135a255/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">
              LinkedIn
            </a>
            <a href="https://github.com/mairaaslam1" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition">
              GitHub
            </a>
          </div>

          <div className="text-gray-600 dark:text-gray-400">
            <p className="mb-2">📍 Jamia Hamdard, New Delhi | New Delhi-25</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 shadow-md z-50">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-purple-600">Maira Aslam</div>
        <ul className="hidden md:flex gap-8">
          <li><a href="#hero" className="hover:text-purple-600 transition">Home</a></li>
          <li><a href="#education" className="hover:text-purple-600 transition">Education</a></li>
          <li><a href="#experience" className="hover:text-purple-600 transition">Experience</a></li>
          <li><a href="#projects" className="hover:text-purple-600 transition">Projects</a></li>
          <li><a href="#skills" className="hover:text-purple-600 transition">Skills</a></li>
        </ul>
      </nav>
    </header>
  )
}

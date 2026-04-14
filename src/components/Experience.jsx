export default function Experience() {
  const experiences = [
    {
      company: "Ethara.ai",
      position: "AI Intern",
      date: "Jun 19, 2026 - 31 March 2026",
      type: "On Site",
      description: [
        "Performing post-training on Large Language Models (LLMs) to enhance model alignment and accuracy.",
        "Implementing Retrieval-Augmented Generation (RAG) pipelines for knowledge-intensive AI applications.",
        "Managing containerized deployments using Docker and overseeing workflows on multiple resources.",
        "Orchestrating collaborative development and CI/CD workflows via GitHub and version control."
      ]
    },
    {
      company: "NikahForever",
      position: "QA Intern",
      date: "Aug 2025 - Oct 2025",
      type: "On Site",
      description: [
        "Conducted QA testing for React and Flutter based web and mobile applications.",
        "Executed manual and automation testing using Postman and Jenkins."
      ]
    },
    {
      company: "Eduexcel Global",
      position: "Full-Stack Developer Intern",
      date: "Feb 2025 - Jul 2025",
      type: "On Site",
      description: [
        "Developed a custom WordPress website using HTML5, CSS3, and JavaScript.",
        "Integrated PHP and managed MySQL databases."
      ]
    },
    {
      company: "Quintero Corps",
      position: "Full-Stack Developer Intern",
      date: "Jun 2024 - Aug 2024",
      type: "On Site",
      description: [
        "Designed responsive webpages using WordPress and Bootstrap."
      ]
    }
  ]

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-12 text-center">Work Experience</h2>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400">{exp.company}</h3>
                  <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold">{exp.position}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600 dark:text-gray-400 font-semibold">{exp.date}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
                    {exp.type}
                  </span>
                </div>
              </div>
              
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

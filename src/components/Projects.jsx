export default function Projects() {
  const projects = [
    {
      title: "AI Research Assistant",
      year: "2026",
      tools: ["Python", "FastAPI", "React", "RAG", "Groq API"],
      description: [
        "Built an AI-powered research assistant to fetch, summarize, and analyze academic papers using Retrieval-Augmented Generation (RAG).",
        "Integrated multi-agent workflows for query understanding, document retrieval, and response generation."
      ]
    },
    {
      title: "Speech and Text Emotion Recognition Model",
      year: "2025",
      tools: ["Python", "NLP", "Machine Learning", "Signal Processing"],
      description: [
        "Built a solution to detect emotions in speech/text for mental health applications."
      ]
    },
    {
      title: "Customized CNN Model For Skincare Analysis",
      year: "2025",
      tools: ["Python", "CNN", "Deep Learning", "Image Processing"],
      description: [
        "Developed a CNN model to analyze different skin types like Acne Prone, Oily Type, Normal.",
        "Recommended skin care According to the skin type of the person"
      ]
    }
  ]

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400 flex-1">{project.title}</h3>
                <span className="ml-2 text-gray-600 dark:text-gray-400 font-semibold whitespace-nowrap">{project.year}</span>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm">{project.description[0]}</p>
              
              {project.description.length > 1 && (
                <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm">{project.description[1]}</p>
              )}
              
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs font-semibold">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

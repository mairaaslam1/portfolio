export default function Skills() {
  const skillCategories = [
    {
      category: "AI & ML",
      skills: ["AI/LLMs", "Python", "Groq API", "Transformers", "Model Training", "Fine Tuning", "Structured Output Generation(JSON)", "Batch Inference", "Llama 3.1", "YOLO", "SSD", "R-CNN"]
    },
    {
      category: "Tech Stack",
      skills: ["Flask", "REST APIs", "Firestore", "Firebase Auth"]
    },
    {
      category: "Tools & DevOps",
      skills: ["Git and GitHub", "Cursor AI", "Claude", "Jenkins", "Postman", "Jira", "ELK(theoretically)"]
    },
    {
      category: "Concepts",
      skills: ["NLP", "LLM Integration", "CNN", "ANN", "RAG", "Microservices", "DataPipelines"]
    }
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-12 text-center">Skills</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((skillCat, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4">{skillCat.category}</h3>
              
              <div className="flex flex-wrap gap-2">
                {skillCat.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full text-sm font-semibold hover:shadow-lg transition"
                  >
                    {skill}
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

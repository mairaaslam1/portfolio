export default function Education() {
  const education = [
    {
      degree: "B.Tech, CSE",
      institution: "Jamia Hamdard, New Delhi",
      cgpa: "8.45",
      year: "2026 (Exp.)"
    },
    {
      degree: "Senior Secondary",
      institution: "ASPAM Scottish School, CBSE",
      cgpa: "86%",
      year: "2022"
    },
    {
      degree: "Secondary",
      institution: "ASPAM Scottish School, CBSE",
      cgpa: "91%",
      year: "2020"
    }
  ]

  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-12 text-center">Education</h2>
        
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex flex-wrap justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400">{edu.degree}</h3>
                <span className="text-gray-600 dark:text-gray-400 font-semibold">{edu.year}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-2">{edu.institution}</p>
              <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">CGPA/Percentage: {edu.cgpa}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Achievements() {
  const achievements = [
    {
      title: "Placement Cell Head",
      organization: "Jamia Hamdard",
      date: "2022 - Present",
      description: "Managing recruitment and corporate relations"
    },
    {
      title: "Content Team Member",
      organization: "Hacked By JiH Hackathon",
      date: "2022 - 2024",
      description: "Coordinated event content"
    }
  ]

  return (
    <section id="achievements" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-12 text-center">Achievements</h2>
        
        <div className="space-y-6">
          {achievements.map((achievement, index) => (
            <div key={index} className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex flex-wrap justify-between items-start mb-2">
                <div>
                  <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400">{achievement.title}</h3>
                  <p className="text-lg text-blue-600 dark:text-blue-400">{achievement.organization}</p>
                </div>
                <span className="text-gray-600 dark:text-gray-400 font-semibold">{achievement.date}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-lg">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

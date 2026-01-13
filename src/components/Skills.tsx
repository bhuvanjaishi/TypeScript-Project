const Skills = () => {
  const skills = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS"]
  return (
    <section id="skills" className="py-20 bg-white text-gray-800">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-6">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div key={skill} className="bg-green-100 text-green-800 p-4 rounded shadow text-center font-semibold">{skill}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

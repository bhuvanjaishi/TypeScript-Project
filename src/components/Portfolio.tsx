const Portfolio = () => {
  const projects = [
    { name: "Project 1", description: "React + Tailwind", link: "#" },
    { name: "Project 2", description: "Node.js API", link: "#" },
    { name: "Project 3", description: "Full MERN Stack", link: "#" },
  ]
  return (
    <section id="portfolio" className="py-20 bg-gray-100 text-gray-800">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-6">Portfolio</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.name} className="bg-white p-6 rounded shadow hover:scale-105 transform transition">
              <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
              <p className="mb-4">{project.description}</p>
              <a href={project.link} className="text-green-600 font-bold hover:underline">View</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio

// Skills.jsx
const skills = {
  frontend: ["HTML", "CSS", "JavaScript", "React", "Tailwind", "Three.js"],
  backend: ["Node.js", "Express", "REST API"],
  database: ["MongoDB", "Firebase", "SQL"],
  tools: ["Git", "GitHub", "Postman", "VS Code"],
  ai: ["Python", "TensorFlow", "OpenCV", "LLMs", "Agentic AI"],
};

const Skills = () => {
  return (
    <section className="py-16 bg-gray-900 text-white" id="skills">
      <h2 className="text-4xl font-bold text-center mb-10">Skills</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {Object.entries(skills).map(([category, list], i) => (
          <div key={i} className="bg-gray-800 p-6 rounded-xl shadow-xl">
            <h3 className="text-2xl font-semibold mb-4 capitalize">
              {category}
            </h3>
            <div className="flex flex-wrap gap-3">
              {list.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-700 rounded-lg text-sm hover:bg-indigo-600 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

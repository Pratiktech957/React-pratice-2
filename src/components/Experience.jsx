// Experience.jsx
const experience = [
  {
    year: "2024",
    title: "AI / ML Projects",
    description:
      "Built multiple AI models including chatbots, image detection, and automation agents.",
  },
  {
    year: "2023",
    title: "Full Stack Development",
    description:
      "Developed MERN stack applications, dashboards, authentication systems.",
  },
  {
    year: "2022",
    title: "College Projects",
    description:
      "Created academic projects in web development & Python automation.",
  },
];

const Experience = () => {
  return (
    <section className="py-16 bg-black text-white" id="experience">
      <h2 className="text-4xl font-bold text-center mb-12">Experience</h2>

      <div className="relative max-w-4xl mx-auto">
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gray-700 h-full"></div>

        {experience.map((exp, index) => (
          <div
            key={index}
            className={`mb-10 flex items-center w-full ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div className="w-1/2 bg-gray-800 p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold">{exp.title}</h3>
              <p className="text-indigo-400 font-semibold">{exp.year}</p>
              <p className="mt-2 opacity-80">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;

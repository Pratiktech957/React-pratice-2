// Services.jsx
const services = [
  {
    title: "Web Development",
    description: "Full-stack websites with modern UI and fast backend.",
  },
  {
    title: "AI Automation",
    description: "LLM agents, chatbots, OCR, automation solutions.",
  },
  {
    title: "3D Websites",
    description: "Interactive 3D elements using Three.js & R3F.",
  },
];

const Services = () => {
  return (
    <section className="py-16 bg-gray-900 text-white" id="services">
      <h2 className="text-4xl font-bold text-center mb-10">Services</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {services.map((s, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transition"
          >
            <h3 className="text-2xl font-semibold mb-2">{s.title}</h3>
            <p className="opacity-80">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;

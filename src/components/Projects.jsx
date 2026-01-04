const Projects = () => {
  return (
    <section id="projects" className="p-10 bg-black text-white">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-5 rounded-xl">Project 1</div>
        <div className="bg-gray-800 p-5 rounded-xl">Project 2</div>
        <div className="bg-gray-800 p-5 rounded-xl">Project 3</div>
      </div>
    </section>
  );
};

export default Projects;

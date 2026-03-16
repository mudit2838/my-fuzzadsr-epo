import { Reveal } from "./Reveal";

const projects = [
  { id: 1, title: "Project 1", category: "Portfolio", gradient: "from-purple-900 to-indigo-900" },
  { id: 2, title: "Project 2", category: "Portfolio", gradient: "from-cyan-900 to-blue-900" },
  { id: 3, title: "Project 3", category: "Portfolio", gradient: "from-emerald-900 to-teal-900" },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-5">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-col items-center mb-16 relative">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Work</h2>
            <span className="w-24 h-1 bg-[#1db6ff] rounded-full"></span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={0.2 + (index * 0.1)}>
              <div className="group relative rounded-[2rem] overflow-hidden cursor-pointer aspect-[4/3] bg-white border border-gray-200 shadow-lg">
                {/* Simulated Image Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80 group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]`}></div>
                
                {/* Dark Overlay substituted with subtle white gradient for modern feel */}
                <div className="absolute inset-0 bg-white/20 group-hover:bg-white/10 transition-colors duration-500"></div>
                
                {/* Gradient Overlay for Text Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]">
                  <p className="text-[#00a5e0] font-bold text-sm mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{project.category}</p>
                  <h3 className="text-2xl font-bold text-gray-900">{project.title}</h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
import { PROJECTS, BLOG_POSTS } from "../constants";

const Overlay = ({ activeView, onClose }) => {
  if (activeView === "idle")
    return (
      <div className="absolute top-10 left-10 pointer-events-none select-none">
        <h1 className="text-6xl font-black tracking-tighter text-white opacity-90">
          MBK
          <br />@ Metalogis.io_
        </h1>
        <p className="mt-4 text-indigo-400 font-mono text-sm tracking-widest">
          CLICK OBJECTS TO EXPLORE
        </p>
      </div>
    );

  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-in fade-in duration-300">
      <button
        onClick={onClose}
        className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors text-4xl"
      >
        ✕
      </button>

      <div className="max-w-4xl w-full max-h-[80vh] overflow-y-auto custom-scrollbar pr-4">
        {activeView === "monitor" && (
          <div className="space-y-12">
            <h2 className="text-5xl font-bold text-green-400 font-mono mb-8 border-b border-green-400/20 pb-4">
              ~/projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-all group"
                >
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-green-400">
                    {project.title}
                  </h3>
                  <p className="text-white/60 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-widest px-2 py-1 bg-white/10 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    className="text-sm font-mono text-indigo-400 hover:underline"
                  >
                    VIEW_SOURCE →
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === "notebook" && (
          <div className="space-y-12">
            <h2 className="text-5xl font-serif text-amber-200 mb-8 border-b border-amber-200/20 pb-4 italic">
              Thoughts & Insights
            </h2>
            <div className="space-y-8">
              {BLOG_POSTS.map((post, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <span className="text-xs text-amber-200/50 font-mono">
                    {post.date}
                  </span>
                  <h3 className="text-3xl font-bold mt-1 group-hover:translate-x-2 transition-transform duration-300">
                    {post.title}
                  </h3>
                  <p className="text-white/50 mt-2 max-w-2xl">{post.excerpt}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === "contact" && (
          <div className="text-center space-y-8">
            <h2 className="text-6xl font-black italic">LET'S CONNECT</h2>
            <p className="text-xl text-white/60">
              Ready to build the future of the web?
            </p>
            <div className="flex justify-center gap-10 text-4xl">
              <a href="#" className="hover:text-indigo-400 transition-colors">
                📧
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                💼
              </a>
              <a href="#" className="hover:text-pink-400 transition-colors">
                🐦
              </a>
              <a
                href="mailto:hello@dev.desk"
                className="hover:text-green-400 transition-colors"
              >
                ✉️
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Overlay;

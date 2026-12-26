import { MoveRight } from "lucide-react";
import React from "react";
import { useState, useEffect } from "react";
function Projects() {
      const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = document.getElementById('project');
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, [isVisible]);
  return (
    <section id="project" className="w-full py-20 scroll-mt-20 flex items-center justify-center">
      <div className={`max-w-7xl mx-auto  ${isVisible ? 'opacity-0 animate-[fadeIn_1s_ease-in_0.6s_forwards]' : 'opacity-0'}`}>
        <div className="text-white text-center mb-12">
          <h1 className="font-bold pb-12 text-4xl md:text-5xl">
            Featured Projects
          </h1>
        </div>
        <div className="grid grid-cols-1 gap-5 mx-5 lg:mx-10 max-w-3xl mx-auto">
          <div className=" backdrop-blur-sm p-8 rounded-3xl border border-gray-700/50 shadow-xl hover:shadow-violet-500/20 transition-all duration-300 flex flex-col">
          <div className="flex flex-col gap-3 flex-grow">
              <h1 className="font-medium text-white text-2xl">
                TaskFlow
              </h1>
              <p className="text-gray-400 text-sm py-2">
                Trello-style task management app with JWT user authentication,
                persistent Kanban card movement, relational schema migrations
                via Alembic, and a decoupled React frontend.
              </p>
              <div className="flex flex-col gap-5 mt-auto">
              <div className="flex items-center gap-2 flex-wrap">
                   <span className="bg-gradient-to-r from-zinc-800/20 to-zinc-900/20 text-sky-300 px-2 py-3 rounded-full border border-blue-400/40 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 cursor-default text-xs">
                    FastAPI
                  </span>
                 <span className="bg-gradient-to-r from-zinc-800/20 to-zinc-900/20 text-sky-300 px-2 py-3 rounded-full border border-blue-400/40 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 cursor-default text-xs">
                    PostgreSQL (Neon)
                  </span>
                   <span className="bg-gradient-to-r from-zinc-800/20 to-zinc-900/20 text-sky-300 px-2 py-3 rounded-full border border-blue-400/40 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 cursor-default text-xs">
                    SQLAlchemy
                  </span>
                   <span className="bg-gradient-to-r from-zinc-800/20 to-zinc-900/20 text-sky-300 px-2 py-3 rounded-full border border-blue-400/40 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 cursor-default text-xs">
                    Alembic
                  </span>
                   <span className="bg-gradient-to-r from-zinc-800/20 to-zinc-900/20 text-sky-300 px-2 py-3 rounded-full border border-blue-400/40 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 cursor-default text-xs">
                    JWT Auth
                  </span>
                   <span className="bg-gradient-to-r from-zinc-800/20 to-zinc-900/20 text-sky-300 px-2 py-3 rounded-full border border-blue-400/40 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 cursor-default text-xs">
                    React
                  </span>
                   <span className="bg-gradient-to-r from-zinc-800/20 to-zinc-900/20 text-sky-300 px-2 py-3 rounded-full border border-blue-400/40 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 cursor-default text-xs">
                    Render
                  </span>
                   <span className="bg-gradient-to-r from-zinc-800/20 to-zinc-900/20 text-sky-300 px-2 py-3 rounded-full border border-blue-400/40 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 cursor-default text-xs">
                    Vercel
                  </span>
              </div>
              <a
                href="https://task-manage-taupe.vercel.app/login"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-300 flex text-sm items-center gap-2 hover:text-purple-500"
              >
                Live Demo <MoveRight size={18} />
              </a>
              </div>
            </div></div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
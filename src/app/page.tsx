import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-300 selection:bg-blue-500/30 font-sans">
      {/* Background Ambient Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-10 max-w-6xl mx-auto px-6 py-10 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter text-white">
          RA<span className="text-blue-500">J.</span>
        </div>
        <div className="flex gap-8 items-center font-medium text-xs uppercase tracking-widest">
          <a href="#projects" className="hover:text-blue-400 transition-colors">
            Projects
          </a>
          <a href="#skills" className="hover:text-blue-400 transition-colors">
            Skills
          </a>
          <a
            href="https://github.com/Raj-Shirke"
            target="_blank"
            className="px-5 py-2 bg-white text-black rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-xl shadow-white/5"
          >
            GitHub
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-32">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-mono mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            MASTER OF COMPUTER APPLICATIONS (MCA)
          </div>

          <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tighter leading-[0.9]">
            Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400">
              Intelligent Systems.
            </span>
          </h1>

          <p className="text-xl text-slate-400 leading-relaxed mb-12 max-w-2xl">
            Hi, I&apos;m{" "}
            <span className="text-white font-semibold">Raj Shirke</span>. I
            build robust full-stack applications by bridging{" "}
            <span className="text-blue-400">Java Spring Boot</span>{" "}
            architectures with{" "}
            <span className="text-emerald-400">Python AI</span> capabilities.
          </p>

          <div className="flex flex-wrap gap-6">
            <a
              href="#projects"
              className="group px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-500 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20"
            >
              Explore My Work
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="relative z-10 max-w-6xl mx-auto px-6 py-24 border-t border-slate-900/50"
      >
        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/3">
            <h2 className="text-3xl font-bold text-white mb-4 italic tracking-tighter">
              Technical <br /> Arsenal.
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              My core focus is building high-availability backends and
              integrating them with modern frontend frameworks and AI logic.
            </p>
          </div>

          <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { name: "Java Spring Boot", color: "blue" },
              { name: "Python (Flask/AI)", color: "emerald" },
              { name: "MySQL / JDBC", color: "indigo" },
              { name: "React / Next.js", color: "sky" },
              { name: "Tailwind CSS", color: "cyan" },
              { name: "Git & GitHub", color: "slate" },
            ].map((skill) => (
              <div
                key={skill.name}
                className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/30 transition-all group"
              >
                <p className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Preview Section */}
      <section
        id="projects"
        className="relative z-10 max-w-6xl mx-auto px-6 py-20 border-t border-slate-900"
      >
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Featured Project
            </h2>
            <p className="text-slate-500">Latest technical build</p>
          </div>
        </div>

        {/* Project Card */}
        <div className="group bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] hover:border-blue-500/50 transition-all duration-500">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex gap-3 mb-6">
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-bold tracking-widest rounded-full border border-blue-500/20 uppercase">
                  Java
                </span>
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold tracking-widest rounded-full border border-emerald-500/20 uppercase">
                  Python AI
                </span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                Smart Inventory System
              </h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                A full-stack enterprise solution that uses a Flask-based AI
                engine to predict dynamic pricing and inventory needs,
                seamlessly integrated with a Spring Boot backend and MySQL.
              </p>
              <div className="flex gap-6 text-sm font-medium">
                <a
                  href="https://github.com/Raj-Shirke/Smart-Inventory-Final"
                  className="text-white hover:underline flex items-center gap-2"
                >
                  View Code
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
            <div className="relative aspect-video bg-slate-950 rounded-xl border border-slate-800 overflow-hidden group-hover:border-blue-500/50 transition-all duration-500">
              <Image
                src="/project-img.png"
                alt="Smart Inventory Dashboard"
                fill
                className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Footer / Contact */}
      <footer className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center border-t border-slate-900/50">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">
          Ready to build something <span className="text-blue-500">smart?</span>
        </h2>
        <p className="text-slate-400 mb-10">
          I’m currently looking for MCA internship opportunities.
        </p>
        <a
          href="mailto:your-email@example.com"
          className="inline-block px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-blue-500 hover:text-white transition-all shadow-2xl shadow-white/5"
        >
          Say Hello 👋
        </a>
        <div className="mt-20 text-xs text-slate-600 font-mono">
          © 2026 RAJ SHIRKE // BUILT WITH NEXT.JS 15
        </div>
      </footer>
    </main>
  );
}

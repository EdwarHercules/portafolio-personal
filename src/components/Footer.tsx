export default function Footer(): React.JSX.Element {
  return (
    <footer className="w-full bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-8">
      <div className="flex flex-col items-center justify-center">
        {/* Sección de enlaces */}
        <div className="mb-4 text-center">
          <a href="#about" className="text-slate-600 dark:text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm mx-4">About Me</a>
          <a href="#projects" className="text-slate-600 dark:text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm mx-4">My Projects</a>
          <a href="#skills" className="text-slate-600 dark:text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm mx-4">My Skills</a>
          <a href="#contact" className="text-slate-600 dark:text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm mx-4">Contact Me</a>
        </div>

        <div className="section-divider mb-4" style={{ maxWidth: "400px" }}></div>

        {/* Derechos de autor */}
        <p className="text-xs text-slate-500 dark:text-slate-600 text-center">© 2025 Edwar Hércules. All rights reserved.</p>
      </div>
    </footer>
  );
}

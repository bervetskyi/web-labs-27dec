import { useEffect, useState } from "react";
import Header from "./components/Header";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import ContactForm from "./components/ContactForm";

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    const hour = new Date().getHours();
    return hour >= 7 && hour < 21 ? "light" : "dark";
  });

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 60000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-6 text-slate-800 transition-colors duration-300 dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-3xl">
        <Header
          name="Бервецький Андрій"
          group="Студент групи КБ-301"
          theme={theme}
          onToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
        />

        <div className="mb-6 flex justify-center">
          <button
            onClick={() => setIsOpen(true)}
            className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white shadow transition hover:bg-blue-700"
          >
            Написати мені
          </button>
        </div>

        <Experience />
        <Education />
        <Reviews />
        <Footer />
      </div>

      {isOpen && <ContactForm onClose={() => setIsOpen(false)} />}
    </div>
  );
}

export default App;
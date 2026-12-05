import { useEffect, useState } from "react";
import { Bot } from "lucide-react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AboutMe } from "./components/AboutMe";
import { LearningPath } from "./components/LearningPath";
import MySkills from "./components/MySkills";
import { MyProjects } from "./components/MyProjects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Certificates } from "./components/Certificates";
import AIChat from "./components/AIChat";
import AdminProjects from "./components/AdminProjects";
import { ScrollProgress } from "./components/ScrollProgress";

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(() => window.location.hash === "#admin");

  // The "add project" form lives at  /#admin  (not linked anywhere on the site)
  useEffect(() => {
    const onHash = () => setIsAdmin(window.location.hash === "#admin");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  if (isAdmin) return <AdminProjects />;

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">

      {/* Subtle Gradient Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-indigo-600 opacity-20 blur-3xl rounded-full"></div>
      </div>

      <ScrollProgress />
      <Header />
      <main>
        <Hero onAskAI={() => setChatOpen(true)} />
        <AboutMe />
        <LearningPath />
        <MySkills />
        <MyProjects />
        <Certificates />
        <Contact />
      </main>
      <Footer onAskAI={() => setChatOpen(true)} />

      {/* Floating chat button, available on every section */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          aria-label="Ask the AI assistant"
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.6)] hover:scale-110 transition-transform"
        >
          <Bot className="w-6 h-6 text-white" />
        </button>
      )}

      <AIChat isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}

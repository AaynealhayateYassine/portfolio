import { LanguageProvider } from "./lib/LanguageContext";
import { ThemeProvider } from "./lib/ThemeContext";
import { usePortfolioData } from "./hooks/usePortfolioData";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Experience } from "./sections/Experience";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { Education } from "./sections/Education";
import { Contact } from "./sections/Contact";

function AppContent() {
  const state = usePortfolioData();

  if (state.status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="font-mono text-sm text-text-muted">$ loading...</p>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center">
        <p className="font-mono text-sm text-diff-remove">{state.message}</p>
      </div>
    );
  }

  const { profile, experience, education, projects, wordpressProjects, skills } = state.data;

  return (
    <>
      <Nav name={profile.name} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Experience items={experience} />
        <Projects items={projects} wordpressItems={wordpressProjects} />
        <Skills groups={skills} />
        <Education items={education} />
        <Contact profile={profile} />
      </main>
      <Footer name={profile.name} />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
